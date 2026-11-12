/**
 * UNIQ product content.
 *
 * Facts (specs, numbers, notes) come from the official product pages on SIMI.vn, where UNIQ
 * products are sold. Keep them in sync with SIMI.vn; never add numbers SIMI.vn does not publish.
 * Product images are the background-removed cut-outs used by the SIMI app.
 */
import type { LanguageCode } from '@/i18n/domainLocale';
import { productsEn } from './products.en';
import { productsJa } from './products.ja';

export interface QA {
  q: string;
  a: string;
}

export interface ProductText {
  name: string;
  /** Four headline numbers shown large on the product page. */
  stats: [string, string][];
  /** One sentence for lists, meta descriptions and AI summaries. */
  short: string;
  desc: string;
  highlights: { title: string; text: string }[];
  specs: [string, string][];
  inBox?: string[];
  faq: QA[];
  notes?: string[];
}

export type CategoryId = 'cleaning' | 'personal-care' | 'living';

export interface ProductContent {
  slug: string;
  model: string;
  category: CategoryId;
  simiUrl: string;
  video?: string;
  /** Warranty in months for the main unit (motor warranty for vacuums is longer). */
  warranty: string;
  cutouts: string[];
  /** Product photos from SIMI.vn (in use, details), shown in the editorial rows. */
  gallery: string[];
  text: Partial<Record<LanguageCode, ProductText>> & { vi: ProductText };
}

const CUT = 'https://pmcewuonkfurdnkzptsg.supabase.co/storage/v1/object/public/app-content/products';
const SIMI = 'https://simi.vn';

export const categories: Record<CategoryId, Record<LanguageCode, string>> = {
  cleaning: { vi: 'Làm sạch nhà cửa', en: 'Home cleaning', ja: 'ホームクリーニング' },
  'personal-care': { vi: 'Chăm sóc cá nhân', en: 'Personal care', ja: 'パーソナルケア' },
  living: { vi: 'Tiện ích gia đình', en: 'Home living', ja: 'リビング家電' },
};

export const productContent: ProductContent[] = [
  {
    slug: 'falcon-q5',
    model: 'Falcon Q5',
    category: 'cleaning',
    simiUrl: `${SIMI}/may-hut-bui-cam-tay-khong-day-uniq-falcon-q5`,
    warranty: 'motor-24',
    cutouts: [`${CUT}/uniq-q5/uniq-q5-cutout.webp`],
    gallery: [
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/5-70398601-52c7-4bfa-bc20-afe72636385d.jpg?v=1793328387670',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/15.jpg?v=1793328387670',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/8-ebc0dd34-48b3-4fb1-8c70-ce5825e6cd18.jpg?v=1793328387670',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/7-b14e0a76-f78b-449b-a37a-21a18d4c41bc.jpg?v=1793328387670',
    ],
    text: {
      vi: {
        name: 'Máy hút bụi không dây UNIQ Falcon Q5',
        stats: [['30 kPa', 'Lực hút'], ['60 phút', 'Pin chế độ ECO'], ['1,44 kg', 'Khối lượng'], ['< 60 dB', 'Độ ồn']],
        short: 'Máy hút bụi cầm tay không dây động cơ BLDC 350W, lực hút 30 kPa, nặng 1,44 kg, pin đến 60 phút.',
        desc: 'Falcon Q5 là máy hút bụi cầm tay không dây cao cấp nhất của UNIQ. Động cơ không chổi than BLDC 350W cho lực hút 30 kPa trong thân máy chỉ 1,44 kg, pin 2.600 mAh tháo rời chạy tới 60 phút ở chế độ ECO. Đầu hút sàn chiếu đèn xanh giúp thấy rõ bụi mịn và lông thú.',
        highlights: [
          { title: 'Động cơ BLDC 350W', text: 'Không chổi than, êm và bền, lực hút tới 30 kPa.' },
          { title: 'Đèn xanh phát hiện bụi mịn', text: 'Đầu hút sàn chiếu sáng làm lộ bụi li ti và lông thú khó nhìn bằng mắt thường.' },
          { title: 'Pin tháo rời 2.600 mAh', text: 'Quản lý pin BMS, chạy 55–60 phút ở ECO, 25 phút ở MED, 15–17 phút ở MAX.' },
          { title: 'Màng lọc HEPA kép', text: 'Giữ lại 99,95% bụi mịn PM10 và PM2.5 từ 0,3 micron.' },
          { title: 'Nhẹ 1,44 kg, ống nối telescopic', text: 'Dễ hút trần, rèm, cầu thang mà không phải cúi người.' },
        ],
        specs: [
          ['Model', 'Falcon Q5'],
          ['Động cơ', 'Không chổi than BLDC 350W'],
          ['Lực hút', '30 kPa'],
          ['Khối lượng máy', '1,44 kg'],
          ['Dung tích hộp bụi', '0,6 L'],
          ['Độ ồn', '< 60 dB'],
          ['Thời lượng pin', 'ECO 55–60 phút · MED 25 phút · MAX 15–17 phút'],
          ['Pin', 'Lithium-ion 2.600 mAh, tháo rời'],
          ['Thời gian sạc', '3–4 giờ'],
          ['Màng lọc', 'HEPA kép'],
          ['Điện áp', 'Vào 110–240V ~ 50/60Hz · ra 30V'],
        ],
        faq: [
          { q: 'Pin Falcon Q5 dùng được bao lâu?', a: '55–60 phút ở chế độ ECO, khoảng 25 phút ở MED và 15–17 phút ở MAX. Sạc đầy mất 3–4 giờ; pin tháo rời nên có thể mua thêm pin dự phòng.' },
          { q: 'Falcon Q5 có lau nhà được không?', a: 'Có ở bộ nâng cao: đầu lau sàn tự động phun nước và xoay bằng điện.' },
        ],
      },
    },
  },
  {
    slug: 'free-a9-pro',
    model: 'Free A9 Pro',
    category: 'cleaning',
    simiUrl: `${SIMI}/may-hut-bui-uniq-free-a9-pro`,
    video: '_mkyCKnMx-I',
    warranty: 'motor-24',
    cutouts: [`${CUT}/uniq-a9-pro/uniq-a9-pro-cutout.webp`, `${CUT}/uniq-a9-pro/uniq-a9-pro-2.webp`, `${CUT}/uniq-a9-pro/uniq-a9-pro-3.webp`],
    gallery: [
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/a9-4-jpeg.jpg?v=1792549322760',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/a9-10-jpeg.jpg?v=1792549322760',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/a9-11-jpeg.jpg?v=1792549322760',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/a9-8-jpeg.jpg?v=1792549322760',
    ],
    text: {
      vi: {
        name: 'Máy hút bụi không dây UNIQ Free A9 Pro',
        stats: [['19.000 Pa', 'Lực hút tối đa'], ['45 phút', 'Thời gian pin'], ['1.000 ml', 'Hộp bụi'], ['1,3 kg', 'Thân máy']],
        short: 'Máy hút bụi không dây động cơ BLDC, lực hút 9.000–19.000 Pa, hộp bụi 1.000 ml, pin đến 45 phút.',
        desc: 'Free A9 Pro là máy hút bụi cầm tay không dây gọn nhẹ với động cơ không chổi than, lực hút tới 19.000 Pa và pin tháo rời chạy đến 45 phút. Hệ thống lốc xoáy Active Cyclonic 9+ tách bụi thô, lông tóc và bụi mịn trong một lần hút, hộp bụi 1.000 ml ít phải đổ.',
        highlights: [
          { title: 'Lực hút tới 19.000 Pa', text: 'Hai mức lực hút cho sàn, sofa, giường đệm và góc hẹp.' },
          { title: 'Lốc xoáy Active Cyclonic 9+', text: 'Tách bụi thô, lông tóc và bụi mịn; nén bụi tới 97,3%.' },
          { title: 'Đầu hút Vortex Drive có đèn LED', text: 'Thấy rõ bụi bẩn khó nhìn; đầu xoay 180° vào gầm giường, khe tủ.' },
          { title: 'Lọc HEPA kép 2 tầng', text: 'Giữ lại 99,95% bụi mịn PM10 và PM2.5 từ 0,3 micron.' },
          { title: 'Pin tháo rời', text: 'Pin Lithium-ion 6 cell 2.000 mAh, quản lý BMS, chạy 18–45 phút.' },
        ],
        specs: [
          ['Model', 'Free A9 Pro'],
          ['Công suất định mức', '150W'],
          ['Hiệu điện thế', '22,2V'],
          ['Lực hút', '9.000–19.000 Pa'],
          ['Thời gian hoạt động', '18–45 phút (tùy chế độ)'],
          ['Pin', '2.000 mAh × 6 cell, tháo rời'],
          ['Dung tích hộp bụi', '1.000 ml'],
          ['Thời gian sạc', '3,5–5 giờ'],
          ['Độ ồn', '< 68 dB'],
          ['Khối lượng', 'Thân máy 1,3 kg · toàn bộ 2,4 kg'],
        ],
        inBox: ['Thân máy', 'Pin Lithium-ion', 'Cục sạc', 'Ống nối dài', 'Đầu hút sàn', 'Đầu hút dẹt', 'Gá treo phụ kiện', 'Đầu hút sofa/nệm (bộ nâng cao)'],
        faq: [
          { q: 'Free A9 Pro khác Falcon Q5 thế nào?', a: 'Falcon Q5 mạnh hơn (30 kPa), nhẹ hơn (1,44 kg) và pin lâu hơn (đến 60 phút). Free A9 Pro có hộp bụi lớn hơn (1.000 ml so với 0,6 L) và giá dễ tiếp cận hơn.' },
          { q: 'Đầu hút sofa có sẵn trong hộp không?', a: 'Đầu hút sofa/nệm chỉ có trong bộ sản phẩm nâng cao.' },
        ],
      },
    },
  },
  {
    slug: 'free-a7',
    model: 'Free A7',
    category: 'cleaning',
    simiUrl: `${SIMI}/may-hut-bui-cam-tay-uniq-free-a7`,
    warranty: 'motor-24',
    cutouts: [`${CUT}/uniq-a7/uniq-a7-cutout.webp`],
    gallery: [
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/vn-11134207-820l4-mf0mx23zrnrccd.jpg?v=1792549316100',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/5-group-696-optimized.png?v=1792549316100',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/8-group-681-optimized.png?v=1792549316100',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/7-group-675-optimized-optimized.png?v=1792549316100',
    ],
    text: {
      vi: {
        name: 'Máy hút bụi không dây UNIQ Free A7',
        stats: [['14.000 Pa', 'Lực hút tối đa'], ['40 phút', 'Thời gian pin'], ['1.000 ml', 'Hộp bụi'], ['1,8 kg', 'Toàn máy']],
        short: 'Máy hút bụi không dây 150W, lực hút tới 14.000 Pa, nặng 1,8 kg, pin tháo rời 25–40 phút.',
        desc: 'Free A7 là máy hút bụi cầm tay không dây nhẹ 1,8 kg, lực hút tới 14.000 Pa, đủ cho việc hút bụi hằng ngày từ sàn nhà, sofa, ô tô đến bàn phím. Phiên bản 2026 dùng hệ thống lọc Active Cyclone 7+, màng HEPA kép và ống nhôm telescopic.',
        highlights: [
          { title: 'Lực hút tới 14.000 Pa', text: 'Đáp ứng các việc hút bụi thường ngày trong gia đình.' },
          { title: 'Nhẹ 1,8 kg', text: 'Dễ dùng cho cả phụ nữ và người lớn tuổi.' },
          { title: 'Pin tháo rời 2.200 mAh', text: 'Dùng liên tục tới 40 phút, dễ thay khi cần.' },
          { title: 'Active Cyclone 7+ và HEPA kép', text: 'Tách bụi thô, lông tóc, bụi mịn; lọc 99,95% bụi PM10, PM2.5.' },
          { title: 'Đầu hút sofa, giường nệm', text: 'Loại bỏ mạt bụi, tóc và lông thú trên bề mặt vải.' },
        ],
        specs: [
          ['Model', 'UNIQ Free A7 2026'],
          ['Công suất', '150W'],
          ['Lực hút', 'Tới 14.000 Pa'],
          ['Khối lượng toàn máy', '1,8 kg'],
          ['Dung tích hộp bụi', '1.000 ml'],
          ['Độ ồn', '< 78 dB'],
          ['Thời gian hoạt động', '25–40 phút'],
          ['Pin', 'Lithium-ion 2.200 mAh × 6 cell, tháo rời'],
          ['Thời gian sạc', '4–5 giờ'],
          ['Nguồn điện', 'Vào 110–240V ~ 50/60Hz · ra 27V'],
        ],
        faq: [
          { q: 'Free A7 phù hợp với nhà như thế nào?', a: 'Căn hộ và nhà phố cần hút bụi hằng ngày với ngân sách vừa phải. Nhà rộng hoặc nuôi thú cưng nên cân nhắc Free A9 Pro hoặc Falcon Q5 có lực hút cao hơn.' },
          { q: 'Ống hút có điều chỉnh độ dài không?', a: 'Có. Ống nhôm telescopic chỉnh được độ dài để hút nóc tủ, rèm cửa, trần nhà.' },
        ],
      },
    },
  },
  {
    slug: 'vortex-x5',
    model: 'Vortex X5',
    category: 'cleaning',
    simiUrl: `${SIMI}/may-lau-san-da-nang-dung-hoi-nuoc-uniq-vortex-x5`,
    video: 'PNnj6-GCpCM',
    warranty: '12',
    cutouts: [`${CUT}/uniq-x5/uniq-x5-cutout.webp`, `${CUT}/uniq-x5/uniq-x5-2.webp`, `${CUT}/uniq-x5/uniq-x5-3.webp`],
    gallery: [
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/x5.png?v=1789638146390',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/3e94889f932a47aab442f02568665a28-tplv-aphluv4xwc-origin-jpeg-jpeg.jpg?v=1789638146390',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/04417e8525fe464e9c2047d53ac5c065-tplv-aphluv4xwc-origin-jpeg-jpeg.jpg?v=1789638146390',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/072ff4dacd014ad3ad7aee72f624b7a0-tplv-aphluv4xwc-origin-jpeg-jpeg.jpg?v=1789638146390',
    ],
    text: {
      vi: {
        name: 'Máy làm sạch hơi nước UNIQ Vortex X5',
        stats: [['2000W', 'Công suất'], ['4 bar', 'Áp suất hơi'], ['1,5 L', 'Bình chứa'], ['15', 'Phụ kiện']],
        short: 'Máy làm sạch bằng hơi nước nóng 2000W, áp suất 4 bar, bình 1,5 L, 15 phụ kiện, không cần hóa chất.',
        desc: 'Vortex X5 làm sạch bằng hơi nước nóng: công suất 2000W, áp suất 4 bar, len vào khe rãnh để đánh bay dầu mỡ và vết bám mà không cần hóa chất tẩy rửa. Bình 1,5 L cho tới 35 phút xông liên tục, đi kèm 15 phụ kiện cho sàn, bếp, nội thất, rèm, ô tô.',
        highlights: [
          { title: '2000W, áp suất 4 bar', text: 'Hơi nước nóng xuyên vào khe rãnh, xử lý dầu mỡ và vết bám cứng đầu.' },
          { title: 'Không cần hóa chất', text: 'Phù hợp gia đình có trẻ nhỏ, thú cưng hoặc người nhạy cảm với chất tẩy rửa.' },
          { title: '15 phụ kiện đi kèm', text: 'Sàn nhà, bếp, đồ gia dụng, nội thất, rèm, đồ chơi, ô tô, thảm, sofa.' },
          { title: 'Bình 1,5 L', text: 'Xông tối đa 35 phút, làm nóng trong 5–6 phút.' },
          { title: 'Khử mùi', text: 'Giảm mùi từ thức ăn, nấm mốc, thú cưng.' },
        ],
        specs: [
          ['Model', 'Vortex X5'],
          ['Công suất', '2000W'],
          ['Áp suất hơi nước', '4 bar'],
          ['Dung tích bình', '1,5 L'],
          ['Thời gian làm nóng', '5–6 phút'],
          ['Thời gian xông tối đa', '35 phút'],
          ['Chiều dài dây', '5 m'],
          ['Trọng lượng', '5,2 kg'],
        ],
        inBox: ['Thân máy', '15 phụ kiện'],
        faq: [
          { q: 'Vortex X5 có thay được nước lau sàn không?', a: 'Với sàn gạch, đá và bề mặt chịu nhiệt, hơi nước nóng làm sạch và khử mùi mà không cần hóa chất. Nên thử trước ở góc khuất với gỗ, sơn hoặc vải nhạy nhiệt.' },
          { q: 'Mất bao lâu để máy sẵn sàng?', a: 'Khoảng 5–6 phút làm nóng; một bình 1,5 L xông được tối đa 35 phút.' },
        ],
        notes: ['Hơi nước rất nóng: không hướng vòi phun vào người hoặc thú cưng.'],
      },
    },
  },
  {
    slug: 'glint-g3',
    model: 'Glint G3',
    category: 'cleaning',
    simiUrl: `${SIMI}/may-hut-nuoc-lau-kinh-cam-tay-khong-day-uniq-glint-g3`,
    warranty: '12',
    cutouts: [`${CUT}/uniq-g3/uniq-g3-cutout.webp`],
    gallery: [
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/2-7fd06582-86d7-49c4-8f49-03f78cfc3d78.jpg?v=1793602962037',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/3-c20be0e9-50c2-44d1-b5e7-2bc96e22005f.jpg?v=1793602962037',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/6.jpg?v=1793602962037',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/7-2d3bc00f-1d4e-4820-8644-ab21ebbe81cc.jpg?v=1793602962037',
    ],
    text: {
      vi: {
        name: 'Máy hút nước lau kính UNIQ Glint G3',
        stats: [['28 cm', 'Đầu hút'], ['35 phút', 'Thời gian pin'], ['200 ml', 'Bình nước bẩn'], ['IPX4', 'Kháng nước']],
        short: 'Máy hút nước lau kính không dây, đầu hút 28 cm, pin 2.200 mAh chạy khoảng 35 phút, kèm bình xịt và khăn microfiber.',
        desc: 'Glint G3 hút sạch nước bẩn còn đọng sau khi lau kính, gương, vách tắm và kính ô tô theo quy trình Xịt – Chà – Hút, giúp bề mặt khô nhanh và hạn chế vệt nước. Máy không dây, đầu hút rộng 28 cm, có van một chiều chống trào ngược.',
        highlights: [
          { title: 'Xịt – Chà – Hút', text: 'Bình xịt làm mềm vết bẩn, khăn microfiber chà sạch, máy hút gọn nước bẩn.' },
          { title: 'Đầu hút rộng 28 cm', text: 'Phủ diện tích lớn mỗi đường gạt trên cửa kính, gương, vách tắm.' },
          { title: 'Khoảng 35 phút mỗi lần sạc', text: 'Pin 2.200 mAh, sạc qua cổng USB-C.' },
          { title: 'Van chống trào ngược', text: 'Khóa nước bẩn trong bình 200 ml, dùng được theo chiều dọc và ngang.' },
        ],
        specs: [
          ['Model', 'Glint G3'],
          ['Lực hút', '1.200 Pa'],
          ['Công suất', '12W'],
          ['Pin', '2.200 mAh, 3,7V'],
          ['Thời gian sử dụng', 'Khoảng 35 ± 5 phút'],
          ['Bình nước bẩn', '200 ml'],
          ['Bình xịt', '350 ml'],
          ['Chiều rộng đầu hút', '28 cm'],
          ['Cổng sạc', 'USB-C'],
          ['Kháng nước', 'IPX4'],
        ],
        inBox: ['Thân máy', 'Bình xịt', '2 khăn microfiber', 'Lưỡi gạt', 'Cáp sạc'],
        faq: [
          { q: 'Glint G3 hút bụi khô được không?', a: 'Không. Máy chỉ dùng cho nước và chất lỏng loãng trên bề mặt cứng, phẳng, chịu nước; không hút bụi khô, rác cứng hay vật sắc.' },
          { q: 'Dùng dung dịch lau kính nào?', a: 'Dung dịch không tạo bọt hoặc ít bọt. Bọt dày có thể trào vào máy làm máy ngừng hoạt động.' },
        ],
        notes: [
          'Không hút quá vạch MAX; hạn chế dùng khi máy nghiêng quá 45° hoặc lật ngược.',
          'Không ngâm thân máy vào nước, không dùng dưới mưa.',
          'Vệ sinh lưỡi gạt sau mỗi lần dùng để tránh vệt trên kính.',
        ],
      },
    },
  },
  {
    slug: 'lazymop-m1',
    model: 'LazyMop M1',
    category: 'cleaning',
    simiUrl: `${SIMI}/cay-lau-nha-uniq-lazymop-m1-g`,
    video: 'wFUWWtwsxeg',
    warranty: 'none',
    cutouts: [`${CUT}/uniq-m1/uniq-m1-cutout.webp`],
    gallery: [
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/ava-3-laynha.png?v=1789638158783',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/09f43e430b8d4fb1ba86857c7c245b26-tplv-aphluv4xwc-origin-jpeg-jpeg.jpg?v=1789638158783',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/8d5d2820ef0744fdbb9f8a159e5fdecb-tplv-aphluv4xwc-origin-jpeg-jpeg.jpg?v=1789638158783',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/905aa1c49ca847bcb6d557f032867bc4-tplv-aphluv4xwc-origin-jpeg-jpeg.jpg?v=1789638158783',
    ],
    text: {
      vi: {
        name: 'Cây lau nhà kẹp khăn UNIQ LazyMop M1',
        stats: [['1 giây', 'Kẹp hoặc bỏ khăn'], ['360°', 'Đầu lau xoay'], ['128 cm', 'Chiều dài M1-G'], ['Inox', 'Thân thép không gỉ']],
        short: 'Cây lau nhà kẹp khăn One-Touch: kẹp hoặc bỏ khăn trong 1 giây, đầu lau xoay 360°, lau khô và ướt.',
        desc: 'LazyMop M1 kẹp được mọi loại khăn, giấy lau hay giẻ trong nhà; chỉ cần 1 giây để kẹp hoặc bỏ khăn bẩn mà không chạm tay. Đầu lau EasyAround xoay 360° len vào góc hẹp và vị trí trên cao, dùng cho sàn, kính, bàn, tủ bếp, trần nhà.',
        highlights: [
          { title: 'One-Touch trong 1 giây', text: 'Kẹp hoặc vứt khăn bẩn mà không cần chạm tay.' },
          { title: 'Dùng mọi loại khăn', text: 'Khăn mặt dùng một lần, giấy lau hoặc giẻ có sẵn trong nhà.' },
          { title: 'Đầu lau xoay 360°', text: 'Vào góc hẹp, gầm tủ và vị trí trên cao.' },
          { title: 'Kẹp răng cá mập, nhíp gắp', text: 'Giữ chặt khăn; nhíp gắp tóc và rác không cần đụng tay.' },
        ],
        specs: [
          ['Model', 'LazyMop M1-S / M1-G'],
          ['Màu sắc', 'Trắng / Đỏ'],
          ['Chất liệu', 'Thép không gỉ, PP, ABS'],
          ['Kích thước M1-S', '16 × 8 × 71 cm'],
          ['Kích thước M1-G', '25 × 10 × 128 cm'],
        ],
        faq: [
          { q: 'Cách thay khăn trên LazyMop M1?', a: 'Nhấn xuống để kẹp khăn vào đầu lau, kéo để bỏ khăn bẩn. Thanh kẹp chỉ mở và đóng khi đầu lau vuông góc với tay cầm.' },
          { q: 'M1-S và M1-G khác nhau thế nào?', a: 'M1-S dài 71 cm cho bàn, kính, tủ bếp; M1-G dài 128 cm cho sàn nhà và trần nhà.' },
        ],
      },
    },
  },
  {
    slug: 'sonic-s3',
    model: 'Sonic S3',
    category: 'personal-care',
    simiUrl: `${SIMI}/tam-nuoc-uniq-sonic-s3`,
    video: 'Bzr5t1m9jeA',
    warranty: '12',
    cutouts: [`${CUT}/uniq-s3/uniq-s3-cutout.webp`],
    gallery: [
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/vn-11134207-820l4-medrz5f7w8w719.jpg?v=1789638154743',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/vn-11134207-820l4-medrz5aqjym94f.jpg?v=1789638154743',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/vn-11134207-820l4-medrz79r2y2rf5.jpg?v=1789638154743',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/vn-11134207-820l4-medrz71ojthic5.jpg?v=1789638154743',
    ],
    text: {
      vi: {
        name: 'Máy tăm nước UNIQ Sonic S3',
        stats: [['300 ml', 'Bình chứa'], ['130 psi', 'Áp lực tối đa'], ['25 ngày', 'Mỗi lần sạc'], ['IPX7', 'Chống nước']],
        short: 'Máy tăm nước không dây, bình 300 ml, áp lực 30–130 psi, 5 mức, pin 2.000 mAh dùng khoảng 25 ngày, IPX7.',
        desc: 'Sonic S3 làm sạch kẽ răng bằng tia nước tần số cao từ motor Mabuchi Nhật Bản 1.400–1.800 nhịp/phút. Bình 300 ml, 5 mức áp lực, đầu tăm xoay 360° và bóng hút trọng lực Gravity Ball giữ dòng nước ổn định ở mọi góc nghiêng. Pin 2.000 mAh dùng khoảng 25 ngày mỗi lần sạc.',
        highlights: [
          { title: 'Motor Mabuchi Nhật Bản', text: '1.400–1.800 nhịp/phút, êm và an toàn cho nướu.' },
          { title: 'Gravity Ball có lưới lọc', text: 'Hút nước ổn định ở mọi góc, chặn tóc và cặn bẩn.' },
          { title: 'Bình 300 ml, 5 mức áp lực', text: 'Chọn theo độ nhạy của răng và nướu.' },
          { title: 'Pin 2.000 mAh, IPX7', text: 'Khoảng 25 ngày mỗi lần sạc, chống nước dùng được trong phòng tắm.' },
        ],
        specs: [
          ['Model', 'Sonic S3'],
          ['Dung tích bình', '300 ml'],
          ['Áp lực nước', '30–130 psi'],
          ['Mức áp lực', '5'],
          ['Công suất', '10W'],
          ['Pin', '2.000 mAh'],
          ['Chống nước', 'IPX7'],
          ['Sạc', '5V – 1A'],
          ['Chất liệu', 'ABS, nhựa PC'],
        ],
        faq: [
          { q: 'Người niềng răng có dùng được không?', a: 'Có. Máy tăm nước đặc biệt hữu ích với người niềng răng, trồng răng, dán sứ vì làm sạch được quanh mắc cài và kẽ răng.' },
          { q: 'Máy có tự tắt không?', a: 'Có. Máy tự tắt sau mỗi 2 phút để bảo vệ động cơ và tiết kiệm pin.' },
        ],
      },
    },
  },
  {
    slug: 'sonic-f4',
    model: 'Sonic F4',
    category: 'personal-care',
    simiUrl: `${SIMI}/tam-nuoc-uniq-sonic-f4-1`,
    video: 'oWkxaYvjZlg',
    warranty: '12',
    cutouts: [`${CUT}/uniq-f4/uniq-f4-cutout.webp`, `${CUT}/uniq-f4/uniq-f4-2.webp`, `${CUT}/uniq-f4/uniq-f4-3.webp`],
    gallery: [
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/vn-11134207-820l4-medrk65ovd3afd.jpg?v=1789638153373',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/vn-11134207-820l4-medrgn1jgtfr15.jpg?v=1789638153373',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/vn-11134207-820l4-medrcyj949vod7.jpg?v=1789638153373',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/vn-11134207-820l4-medrcz0q21vn73.jpg?v=1789638153373',
    ],
    text: {
      vi: {
        name: 'Máy tăm nước gấp gọn UNIQ Sonic F4',
        stats: [['180 ml', 'Bình thu gọn'], ['120 psi', 'Áp lực tối đa'], ['3 × 4', 'Chế độ × mức áp lực'], ['IPX7', 'Chống nước']],
        short: 'Máy tăm nước bình thu gọn 180 ml, 3 chế độ, 4 mức áp lực 30–120 psi, IPX7, tiện mang đi.',
        desc: 'Sonic F4 có bình chứa thu gọn được và khe cắm đầu tăm dự phòng nên gọn khi mang đi làm, đi học, du lịch. Máy dùng motor Mabuchi Nhật Bản, bóng hút trọng lực Gravity Ball có lưới lọc, 3 chế độ làm sạch và 4 mức áp lực.',
        highlights: [
          { title: 'Bình thu gọn 180 ml', text: 'Gấp gọn, có khe cắm đầu tăm dự phòng, tiện mang đi.' },
          { title: '3 chế độ, 4 mức áp lực', text: 'Áp lực 30–120 psi, chọn theo độ nhạy của răng và nướu.' },
          { title: 'Motor Mabuchi Nhật Bản', text: '1.400–1.800 nhịp/phút, êm, ít ồn.' },
          { title: 'IPX7, tự tắt sau 2 phút', text: 'Dùng an toàn trong phòng tắm, bảo vệ động cơ và pin.' },
        ],
        specs: [
          ['Model', 'Sonic F4'],
          ['Dung tích bình', '180 ml (thu gọn được)'],
          ['Áp lực nước', '30–120 psi'],
          ['Chế độ', '3 chế độ · 4 mức áp lực'],
          ['Công suất', '10W'],
          ['Pin', '1.100 mAh'],
          ['Chống nước', 'IPX7'],
          ['Sạc', '5V 1A'],
          ['Chất liệu', 'ABS, nhựa PC'],
        ],
        faq: [
          { q: 'Nên chọn Sonic F4 hay Sonic S3?', a: 'F4 gọn hơn nhờ bình thu gọn, hợp mang đi. S3 có bình lớn hơn (300 ml), 5 mức áp lực và pin 2.000 mAh dùng lâu hơn, hợp dùng ở nhà.' },
          { q: 'Vệ sinh bình chứa thế nào?', a: 'Bình tháo rời được, rửa bằng nước sạch và để khô sau khi dùng.' },
        ],
      },
    },
  },
  {
    slug: 'flow-c6-pro',
    model: 'Flow C6 Pro',
    category: 'living',
    simiUrl: `${SIMI}/quat-doi-luu-uniq-flow-c6`,
    video: 'Ymjt1ZTg1Rk',
    warranty: '12',
    cutouts: [`${CUT}/uniq-c6-pro/uniq-c6-cutout.webp`, `${CUT}/uniq-c6-pro/uniq-c6-pro-2.webp`, `${CUT}/uniq-c6-pro/uniq-c6-pro-3.webp`],
    gallery: [
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/c6-1.png?v=1790391234960',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/artboard-1-9b694642-d8ba-493b-ae5d-4a487015a95b.jpg?v=1790391234960',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/artboard-4a.jpg?v=1790391234960',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/artboard-4-7601109d-e78d-4aee-8ebf-eb5464b7cf4d.jpg?v=1790391234960',
    ],
    text: {
      vi: {
        name: 'Quạt đối lưu UNIQ Flow C6 Pro',
        stats: [['~7 m/s', 'Vận tốc gió'], ['12', 'Cấp gió'], ['4 chiều', 'Xoay tự động'], ['30W', 'Động cơ DC']],
        short: 'Quạt đối lưu động cơ DC không chổi than, xoay 4 chiều, 12 cấp gió tới gần 7 m/s, điều khiển giọng nói.',
        desc: 'Flow C6 Pro là quạt đối lưu không khí: xoay tự động 4 chiều (trái – phải, lên – xuống) và đẩy gió tới gần 7 m/s để làm mát và lưu thông không khí đều khắp phòng. Động cơ DC không chổi than 30W cho sức gió tương đương quạt AC 50–60W, điều khiển bằng giọng nói, remote hoặc cảm ứng.',
        highlights: [
          { title: 'Xoay 4 chiều, gió gần 7 m/s', text: 'Đẩy không khí đi xa, lưu thông đều khắp phòng.' },
          { title: 'Động cơ DC không chổi than', text: '30W cho sức gió tương đương quạt AC 50–60W, êm và tiết kiệm điện.' },
          { title: '12 cấp gió', text: 'Từ gió rất nhẹ khi ngủ đến gió mạnh làm mát nhanh.' },
          { title: 'Giọng nói, remote, cảm ứng', text: 'Hẹn giờ tới 12 tiếng, màn hình LED, tỏa hương tinh dầu.' },
        ],
        specs: [
          ['Model', 'UNIQ Flow C6 / C6 Pro'],
          ['Động cơ', 'DC không chổi than'],
          ['Công suất', '25W (C6) · 30W (C6 Pro)'],
          ['Vận tốc gió', '6,54–6,96 m/s'],
          ['Điện áp', '220V ~ 50Hz'],
          ['Kích thước', '276 × 310 × 1100 mm'],
          ['Chất liệu', 'Nhựa ABS'],
        ],
        faq: [
          { q: 'Quạt đối lưu khác quạt thường thế nào?', a: 'Quạt đối lưu tạo luồng gió tập trung, đi xa và xoay nhiều chiều để đẩy không khí lưu thông khắp phòng, thay vì chỉ thổi vào một hướng.' },
          { q: 'Mùa mưa có dùng được không?', a: 'Có. Chạy ở cấp gió nhẹ giúp đối lưu không khí, hạn chế ẩm mốc quanh năm.' },
        ],
      },
    },
  },
  {
    slug: 'solar-s9-elite',
    model: 'Solar S9 Elite',
    category: 'living',
    simiUrl: `${SIMI}/den-hoc-de-ban-uniq-solar-s9-elite`,
    video: 'SUHsSqnQZxU',
    warranty: '12',
    cutouts: [`${CUT}/uniq-s9/uniq-s9-cutout.webp`, `${CUT}/uniq-s9/uniq-s9-2.webp`],
    gallery: [
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/82ef645bc733412b822a31908aa01ad0-tplv-o3syd03w52-origin-jpeg-jpeg.jpg?v=1792644262437',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/f59dbe0f42e94cfab1bd75bc931e4b9d-tplv-o3syd03w52-origin-jpeg-jpeg.jpg?v=1792644262437',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/106634edbf00416699bf44880c548d55-tplv-o3syd03w52-origin-jpeg-jpeg.jpg?v=1792644262437',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/6f44dd057b47404481c15d4694cd44ae-tplv-o3syd03w52-origin-jpeg-jpeg.jpg?v=1792644262437',
    ],
    text: {
      vi: {
        name: 'Đèn bàn học UNIQ Solar S9 Elite',
        stats: [['AAA', 'Chuẩn ánh sáng'], ['Ra98', 'Chỉ số hoàn màu'], ['RG0', 'Ánh sáng xanh'], ['14W', 'Công suất']],
        short: 'Đèn bàn học chuẩn ánh sáng AAA, CRI ≥ 98, không nhấp nháy, chống ánh sáng xanh RG0, chế độ Pomodoro.',
        desc: 'Solar S9 Elite là đèn bàn học cao cấp đạt tiêu chuẩn ánh sáng cấp AAA, chỉ số hoàn màu CRI ≥ 98 tái hiện màu như ánh sáng tự nhiên. Đèn không nhấp nháy, chống ánh sáng xanh cấp RG0 và có chế độ Pomodoro, tắt trễ 60 giây, đèn ngủ ánh trăng.',
        highlights: [
          { title: 'Tiêu chuẩn ánh sáng AAA', text: 'Cấp cao nhất, hợp học tập và làm việc dài giờ.' },
          { title: 'CRI ≥ 98', text: 'Phân biệt màu chính xác như dưới ánh nắng.' },
          { title: 'Không nhấp nháy, chống ánh sáng xanh RG0', text: 'Giảm mỏi mắt, nhức đầu khi đọc lâu.' },
          { title: 'Pomodoro, tắt trễ, ánh trăng', text: 'Hẹn giờ học tập trung, tắt trễ 60 giây và đèn ngủ dịu.' },
        ],
        specs: [
          ['Model', 'Solar S9 Elite'],
          ['Chỉ số hoàn màu', 'CRI ≥ Ra98'],
          ['Nhiệt độ màu', '3800K'],
          ['Chống ánh sáng xanh', 'RG0'],
          ['Chức năng', 'Tắt trễ 60 giây, Pomodoro, ánh sáng mặt trăng'],
          ['Công suất', '14W'],
          ['Nguồn điện', '220–240V ~ 50/60Hz, bộ nguồn DC 24V 0,75A'],
          ['Kích thước', '383 × 382 × 454 mm'],
          ['Trọng lượng', '1.188 g'],
        ],
        inBox: ['Đèn Solar S9 Elite', 'Bộ nguồn', 'Sách hướng dẫn'],
        faq: [
          { q: 'Đèn có chống cận thị hoàn toàn không?', a: 'Không. Đèn bảo vệ mắt giúp giảm mỏi mắt nhưng không loại bỏ được tất cả nguyên nhân gây cận thị; trẻ vẫn cần ngồi đúng tư thế và nghỉ mắt định kỳ.' },
          { q: 'Chế độ Pomodoro là gì?', a: 'Chế độ hẹn giờ chia thời gian học thành các phiên tập trung xen kẽ nghỉ ngắn.' },
        ],
        notes: ['Đây là đèn bảo vệ mắt, không loại bỏ được tất cả các nguyên nhân gây cận thị.'],
      },
    },
  },
  {
    slug: 'solar-e7',
    model: 'Solar E7',
    category: 'living',
    simiUrl: `${SIMI}/den-hoc-doc-sach-lam-viec-uniq-solar-e7-chong-can-de-ban-bao-ve-mat-cho-be-led-trang-tri-decor-phong-ngu`,
    video: 'wZjDeMonyQA',
    warranty: '12',
    cutouts: [`${CUT}/uniq-e7/uniq-e7-cutout.webp`, `${CUT}/uniq-e7/uniq-e7-2.webp`, `${CUT}/uniq-e7/uniq-e7-3.webp`],
    gallery: [
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/6-jpg-v-1751514411483.jpg?v=1792644228473',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/artboard-2-png-v-1751514421567.png?v=1792644228473',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/artboard-5-png-v-1751514428010.png?v=1792644228473',
    ],
    text: {
      vi: {
        name: 'Đèn học tích điện UNIQ Solar E7',
        stats: [['1.700 lux', 'Độ sáng tối đa'], ['12 giờ', 'Pin chế độ Eco'], ['3', 'Màu ánh sáng'], ['Ra88', 'Chỉ số hoàn màu']],
        short: 'Đèn học tích điện 60 bóng LED 900–1.700 lux, 3 màu ánh sáng, CRI 88, không nhấp nháy, dùng tới 12 giờ khi mất điện.',
        desc: 'Solar E7 là đèn học tích điện với 60 bóng LED cho độ sáng 900–1.700 lux, 3 chế độ màu (3000K, 4800K, 6000K) và chỉnh độ sáng vô cấp. Đèn lọc tới 99% ánh sáng xanh có hại, không nhấp nháy, CRI 88; pin cho 1,5 giờ ở mức sáng cao nhất và 12 giờ ở chế độ Eco.',
        highlights: [
          { title: 'Tích điện khi mất điện', text: '1,5 giờ ở mức sáng cao nhất, 12 giờ ở chế độ Eco.' },
          { title: '3 màu ánh sáng', text: '3000K vàng ấm, 4800K trung tính, 6000K trắng mát; chỉnh sáng vô cấp.' },
          { title: 'Không nhấp nháy, lọc ánh sáng xanh', text: 'Lọc tới 99% ánh sáng xanh có hại, tản sáng tổ ong giảm bóng mờ.' },
          { title: '4 khớp xoay linh hoạt', text: 'Cổ đèn xoay 360°, chân gập 180° để chỉnh góc chiếu.' },
        ],
        specs: [
          ['Độ sáng', '900–1.700 lux (60 bóng LED)'],
          ['Nhiệt độ màu', '3000K–6000K, 3 chế độ'],
          ['Chỉ số hoàn màu', 'CRI ≥ Ra88'],
          ['Pin', '1,5 giờ (sáng nhất) · 12 giờ (Eco)'],
          ['Điều khiển', 'Cảm ứng'],
          ['Tuổi thọ LED', '30.000 giờ'],
          ['Cổng sạc', 'USB Type-C, 5V – 1A'],
          ['Kích thước', '19 × 8 × 36 cm'],
          ['Trọng lượng', '0,98 kg'],
        ],
        faq: [
          { q: 'Nên chọn Solar E7 hay Solar S9 Elite?', a: 'E7 gọn, tích điện, dùng được khi mất điện và chỉnh 3 màu ánh sáng. S9 Elite cao cấp hơn với chuẩn ánh sáng AAA, CRI ≥ 98 và chế độ Pomodoro, hợp bàn học cố định.' },
          { q: 'Kiểm tra đèn không nhấp nháy bằng cách nào?', a: 'Mở chế độ quay phim của điện thoại và hướng vào đèn; nếu không thấy sọc chạy trên màn hình là đèn không nhấp nháy.' },
        ],
      },
    },
  },
  {
    slug: 'joice-m6',
    model: 'Joice M6',
    category: 'living',
    simiUrl: `${SIMI}/may-hut-chan-khong-uniq-joice-m6-han-khong-ken-tui-bao-quan-thuc-pham-an-toan-tang-kem-10-tui-nham-1`,
    video: '3DtH-fryMOs',
    warranty: '12',
    cutouts: [`${CUT}/uniq-m6/uniq-m6-cutout.webp`],
    gallery: [
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/artboard-1-94561419-3b49-4c6b-a451-553d351e0470-jpg-v-1696564010740.jpg?v=1791972970530',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/artboard-4-png-v-1696564013157.png?v=1791972970530',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/artboard-20-jpg-v-1696564027223.jpg?v=1791972970530',
    ],
    text: {
      vi: {
        name: 'Máy hút chân không UNIQ Joice M6',
        stats: [['65 kPa', 'Lực hút'], ['30 cm', 'Dải hàn'], ['10–24 giây', 'Hút và hàn'], ['80W', 'Công suất']],
        short: 'Máy hút chân không thực phẩm lực hút 65 kPa, hút và hàn tự động một nút, dải hàn 30 cm, hút được đồ khô và ẩm.',
        desc: 'Joice M6 hút sạch không khí trong túi với lực hút 65 kPa rồi hàn kín tự động chỉ bằng một nút bấm, giúp thực phẩm giữ tươi lâu hơn. Dải hàn 30 cm, hàn được mọi loại túi, có chế độ chỉ hàn miệng túi, khay hứng nước thừa và tự dừng khi quá nhiệt.',
        highlights: [
          { title: 'Lực hút 65 kPa', text: 'Hút sạch không khí trong vài giây, dùng cho đồ khô và đồ ẩm.' },
          { title: 'Hút và hàn một nút', text: 'Tự động hút rồi hàn kín, mối hàn chắc, không rò khí.' },
          { title: 'Dải hàn 30 cm', text: 'Hàn túi lớn hoặc nhiều túi cùng lúc; có chế độ chỉ hàn miệng túi.' },
          { title: 'Khay hứng nước, tự ngắt quá nhiệt', text: 'Dễ vệ sinh, an toàn khi dùng lâu.' },
        ],
        specs: [
          ['Lực hút', '65 kPa'],
          ['Công suất', '80W'],
          ['Điện áp', '220–230V, 50–60Hz'],
          ['Thời gian hàn', '5–15 giây'],
          ['Thời gian hút và hàn', '10–24 giây'],
          ['Chiều rộng dải hàn', '30 cm'],
          ['Kích thước', '375 × 82 × 46 mm'],
          ['Chất liệu', 'Nhựa ABS'],
        ],
        faq: [
          { q: 'Dùng túi nào để hút chân không?', a: 'Máy hàn được mọi loại túi, nhưng chỉ hút chân không được túi có 1–2 mặt nhám.' },
          { q: 'Hút được thịt, cá còn ẩm không?', a: 'Được. Máy hút cả đồ khô và đồ ẩm; khay hứng nước thừa tháo rời để vệ sinh.' },
        ],
        notes: ['Chỉ hút chân không được túi có 1–2 mặt nhám.'],
      },
    },
  },
  {
    slug: 'sunny',
    model: 'Sunny',
    category: 'living',
    simiUrl: `${SIMI}/bong-say-quan-ao-uniq-sunny`,
    video: 'aD_Ljlvl3UU',
    warranty: 'none',
    cutouts: [`${CUT}/uniq-sunny/uniq-sunny-cutout.webp`],
    gallery: [
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/c48632b7a8c74ba8b45e9a70ed493aff-tplv-o3syd03w52-origin-jpeg-jpeg.jpg?v=1790406140320',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/491dfe1f59ad4ba9b7502d10bd665219-tplv-o3syd03w52-origin-jpeg-jpeg.jpg?v=1790406140320',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/ff0edb6384e8442692df03bebd7d23c3-tplv-o3syd03w52-origin-jpeg-jpeg.jpg?v=1790406140320',
      'https://bizweb.dktcdn.net/thumb/1024x1024/100/363/179/products/1c45ca4bb19144fe860d3271d19df851-tplv-o3syd03w52-origin-jpeg-jpeg.jpg?v=1790406140320',
    ],
    text: {
      vi: {
        name: 'Bóng sấy quần áo len lông cừu UNIQ Sunny',
        stats: [['30%', 'Giảm thời gian sấy'], ['100%', 'Len lông cừu New Zealand'], ['6', 'Bóng mỗi bộ'], ['7 cm', 'Đường kính']],
        short: 'Bộ 6 bóng sấy 100% len lông cừu New Zealand, giảm thời gian sấy tới 30%, làm mềm vải, giảm nhăn và tĩnh điện.',
        desc: 'Bóng sấy UNIQ Sunny làm từ 100% len lông cừu New Zealand, liên tục đánh tơi và tách quần áo trong máy sấy để không khí lưu thông đều. Quần áo khô nhanh hơn, giảm thời gian sấy tới 30%, mềm hơn mà không cần nước xả, ít nhăn và ít tĩnh điện.',
        highlights: [
          { title: 'Khô nhanh, tiết kiệm điện', text: 'Giảm thời gian sấy tới 30%.' },
          { title: 'Làm mềm vải tự nhiên', text: 'Không cần nước xả hay hóa chất làm mềm.' },
          { title: 'Giảm nhăn, giảm tĩnh điện', text: 'Đánh tơi quần áo, hạn chế bám sợi vải và lông thú.' },
          { title: '100% len lông cừu New Zealand', text: 'Bền, dùng lâu dài.' },
        ],
        specs: [
          ['Chất liệu', '100% len lông cừu New Zealand'],
          ['Đường kính', '7 cm'],
          ['Khối lượng', '40 g/bóng'],
          ['Quy cách', 'Bộ 6 bóng + 1 túi canvas'],
        ],
        faq: [
          { q: 'Dùng bao nhiêu bóng mỗi lần sấy?', a: '3 bóng cho 5–6 bộ đồ; 6 bóng khi sấy nhiều đồ hoặc chăn ga gối. Càng nhiều bóng, hiệu quả sấy càng cao.' },
          { q: 'Cho bóng vào máy giặt được không?', a: 'Không. Chỉ dùng trong máy sấy hoặc máy giặt có chức năng sấy, cho bóng vào trước khi sấy.' },
        ],
        notes: ['Khi bóng bẩn, ngâm nước ấm với nước giặt, thấm khô rồi sấy khô.', 'Có thể nhỏ vài giọt tinh dầu lên bóng để quần áo thơm hơn.'],
      },
    },
  },
];

// English and Japanese copy live in their own files; merge them in here.
for (const product of productContent) {
  product.text.en ??= productsEn[product.slug];
  product.text.ja ??= productsJa[product.slug];
}

export function getProduct(slug: string) {
  return productContent.find((p) => p.slug === slug);
}

export function productText(product: ProductContent, lang: LanguageCode): ProductText {
  return product.text[lang] ?? product.text.vi;
}

/** Display order of the categories in menus and lists. */
export const CATEGORY_ORDER: CategoryId[] = ['cleaning', 'personal-care', 'living'];

/** The short model code drawn large behind a product: 'Flow C6 Pro' → 'C6'. */
export function modelMark(model: string): string {
  return model.split(' ').find((w) => /\d/.test(w)) ?? model.split(' ').pop() ?? model;
}
