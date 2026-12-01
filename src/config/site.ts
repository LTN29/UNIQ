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
    // Customer care published on SIMI.vn.
    hotline: '0849 427 333' as string | null,
    email: 'support@simigo.vn' as string | null,
  },
  /** Contact and stores as published on SIMI.vn. */
  contact: {
    hotline: '0849 427 333',
    hotlineHref: 'tel:0849427333',
    email: 'support@simigo.vn',
    zaloUrl: 'https://zalo.me/4474186527537256538',
    stores: [
      { city: 'storeHanoi', address: '127 Nguyễn Chí Thanh, Láng, Hà Nội' },
      { city: 'storeHcm', address: '347/50 Lê Văn Thọ, Thông Tây Hội, Hồ Chí Minh' },
    ],
  },
  socialLinks: {
    facebook: 'https://www.facebook.com/share/1PnxXQezmN/',
    youtube: 'https://www.youtube.com/@uniq.vietnam.official',
    tiktok: 'https://www.tiktok.com/@uniq.vietnam',
    instagram: 'https://www.instagram.com/uniqvietnam.official',
  },
} as const;
