const siteUrl = import.meta.env.VITE_SITE_URL ?? 'https://uniq-home.com';

export const siteConfig = {
  name: 'UNIQ Home',
  shortName: 'UNIQ',
  title: 'UNIQ - Thiết bị thông minh cho ngôi nhà hiện đại',
  description:
    'UNIQ phát triển các thiết bị gia dụng thông minh, tinh tế và phù hợp với cuộc sống hiện đại.',
  siteUrl,
  locale: 'vi_VN',
  warrantyActivationUrl:
    import.meta.env.VITE_WARRANTY_ACTIVATION_URL ??
    'https://baohanh.simi.vn/kich-hoat-bao-hanh',
  warrantyLookupUrl:
    import.meta.env.VITE_WARRANTY_LOOKUP_URL ?? 'https://baohanh.simi.vn/bao-hanh',
  simiUrl: 'https://simi.vn',
  privacyPolicyUrl: 'https://simi.vn/pages/chinh-sach-bao-mat',
  legalEntity: {
    name: 'CÔNG TY CỔ PHẦN SIMIGO',
    taxId: '0109843713',
    // TODO: populate these from approved company data; do not guess.
    address: null as string | null,
    hotline: null as string | null,
    email: null as string | null,
  },
  socialLinks: {
    facebook: null,
    youtube: null,
    tiktok: null,
  },
} as const;
