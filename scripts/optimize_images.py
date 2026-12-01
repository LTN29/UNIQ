"""Image pipeline for the UNIQ site.

Every picture the site shows is served from public/media in two sizes, so the browser downloads only
what the slot needs:
    <name>.webp       the largest size any page shows (product page, full-width banner)
    <name>-640.webp   cards, thumbnails and phones
and src/constants/imageSizes.ts records each file's pixel size (for srcset and width/height, no layout shift).

    python3 scripts/optimize_images.py           # from the repo root; needs Pillow (pip install pillow)

Remote originals (Supabase) are downloaded once into public/media; local originals are re-encoded in place
only when the result is smaller. Run it again after adding a picture.
"""
import io, json, os, re, sys, urllib.request
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, 'public')
SUPA = 'https://pmcewuonkfurdnkzptsg.supabase.co/storage/v1/object/public'
QUALITY = 76          # photos
QUALITY_ALPHA = 78    # cut-outs on transparent background
ALPHA_QUALITY = 75    # their soft edges; lossless alpha (the WebP default) doubles the file size
SMALL = 640

# Remote pictures used by the site -> local path and the largest box they are ever shown in.
REMOTE = {
    # home page
    f'{SUPA}/images/UNIQ_OPTIMIZED/bannerlight.webp': ('/media/site/hero-banner.webp', 1600),
    f'{SUPA}/images/UNIQ_OPTIMIZED/walllogoseries12.webp': ('/media/site/lifestyle.webp', 1400),
    f'{SUPA}/images/UNIQ_OPTIMIZED/motor.webp': ('/media/site/motor.webp', 1400),
    f'{SUPA}/images/UNIQ_OPTIMIZED/scoll1.webp': ('/media/site/featured-1.webp', 1200),
    f'{SUPA}/images/UNIQ_OPTIMIZED/scoll2.webp': ('/media/site/featured-2.webp', 1200),
    f'{SUPA}/images/UNIQ_OPTIMIZED/scoll3.webp': ('/media/site/featured-3.webp', 1200),
    f'{SUPA}/images/UNIQ_OPTIMIZED/uniq-logo---circle-with-color.webp': ('/media/site/logo-circle.webp', 512),
}
CUTOUTS = ['uniq-a7/uniq-a7-cutout', 'uniq-a9-pro/uniq-a9-pro-2', 'uniq-a9-pro/uniq-a9-pro-3', 'uniq-a9-pro/uniq-a9-pro-cutout',
           'uniq-c6-pro/uniq-c6-cutout', 'uniq-c6-pro/uniq-c6-pro-2', 'uniq-c6-pro/uniq-c6-pro-3', 'uniq-e7/uniq-e7-2',
           'uniq-e7/uniq-e7-3', 'uniq-e7/uniq-e7-cutout', 'uniq-f4/uniq-f4-2', 'uniq-f4/uniq-f4-3', 'uniq-f4/uniq-f4-cutout',
           'uniq-g3/uniq-g3-cutout', 'uniq-m1/uniq-m1-cutout', 'uniq-m6/uniq-m6-cutout', 'uniq-q5/uniq-q5-cutout',
           'uniq-s3/uniq-s3-cutout', 'uniq-s9/uniq-s9-2', 'uniq-s9/uniq-s9-cutout', 'uniq-sunny/uniq-sunny-cutout',
           'uniq-x5/uniq-x5-2', 'uniq-x5/uniq-x5-3', 'uniq-x5/uniq-x5-cutout']
for c in CUTOUTS:
    REMOTE[f'{SUPA}/app-content/products/{c}.webp'] = (f'/media/products/cutouts/{c}.webp', 1200)

# Local pictures: folder -> largest box.
LOCAL = {'/media/products/cutouts': 1200, '/media/news': 1600, '/media/products': 1024}


def fit(im, box):
    im = im.copy()
    im.thumbnail((box, box), Image.LANCZOS)
    return im


def encode(im):
    buf = io.BytesIO()
    if im.mode == 'RGBA':
        im.save(buf, 'WEBP', quality=QUALITY_ALPHA, alpha_quality=ALPHA_QUALITY, method=6)
    else:
        im.save(buf, 'WEBP', quality=QUALITY, method=6)
    return buf.getvalue()


def save(im, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    data = encode(im)
    open(path, 'wb').write(data)
    return len(data)


def process(im, rel, box, keep_if_smaller=None):
    """Write <rel> at `box` and <rel>-640; return the full size in pixels."""
    full = os.path.join(PUB, rel.lstrip('/'))
    big = fit(im, box)
    if keep_if_smaller is not None and os.path.exists(full):
        # local original: only replace it when re-encoding saves bytes
        data = encode(big)
        if len(data) < keep_if_smaller * 0.9 or big.size != im.size:
            open(full, 'wb').write(data)
    else:
        save(big, full)
    if max(big.size) > SMALL:
        save(fit(big, SMALL), full[:-5] + f'-{SMALL}.webp')
    return big.size


def main():
    sizes = {}
    before = after = 0
    for url, (rel, box) in REMOTE.items():
        data = urllib.request.urlopen(url, timeout=60).read()
        before += len(data)
        im = Image.open(io.BytesIO(data)); im.load()
        im = im.convert('RGBA') if im.mode in ('RGBA', 'LA', 'P') else im.convert('RGB')
        sizes[rel] = process(im, rel, box)
        print(f'remote {rel}: {len(data) // 1024} KB -> {os.path.getsize(os.path.join(PUB, rel.lstrip("/"))) // 1024} KB')
    for folder, box in LOCAL.items():
        base = os.path.join(PUB, folder.lstrip('/'))
        for f in sorted(os.listdir(base)):
            p = os.path.join(base, f)
            if not f.endswith('.webp') or re.search(rf'-{SMALL}\.webp$', f) or os.path.isdir(p):
                continue
            rel = f'{folder}/{f}'
            if rel in sizes:
                continue
            n = os.path.getsize(p)
            im = Image.open(p); im.load()
            im = im.convert('RGBA') if im.mode in ('RGBA', 'LA', 'P') else im.convert('RGB')
            sizes[rel] = process(im, rel, box, keep_if_smaller=n)
            print(f'local  {rel}: {n // 1024} KB -> {os.path.getsize(p) // 1024} KB')
    # brand wordmark: small already, just record its size
    for rel in ['/media/brand/uniq-wordmark.webp']:
        sizes[rel] = Image.open(os.path.join(PUB, rel.lstrip('/'))).size

    # favicons from the 180 KB logo.png
    logo = Image.open(os.path.join(PUB, 'images', 'logo.png')).convert('RGBA')
    fit(logo, 32).save(os.path.join(PUB, 'favicon-32.png'), optimize=True)
    fit(logo, 180).save(os.path.join(PUB, 'apple-touch-icon.png'), optimize=True)

    lines = ['/**', ' * Pixel size of every picture in public/media (generated by scripts/optimize_images.py).',
             f' * Each one also exists as <name>-{SMALL}.webp when it is larger than {SMALL} px.', ' */',
             f'export const SMALL_WIDTH = {SMALL};', '',
             'export const imageSizes: Record<string, [number, number]> = {']
    for rel in sorted(sizes):
        w, h = sizes[rel]
        lines.append(f"  '{rel}': [{w}, {h}],")
    lines.append('};')
    open(os.path.join(ROOT, 'src', 'constants', 'imageSizes.ts'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print(f'{len(sizes)} pictures recorded in src/constants/imageSizes.ts')


if __name__ == '__main__':
    sys.exit(main())
