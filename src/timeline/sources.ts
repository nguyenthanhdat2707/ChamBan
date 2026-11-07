import type { Source } from './types';

const accessed = '2026-11-07';

export const timelineSources: Source[] = [
  // Wikipedia — tertiary; used as leads, every claim still needs a stronger source.
  { id: 'wiki-vi-champa', title: 'Wikipedia tiếng Việt · Chăm Pa', url: 'https://vi.wikipedia.org/wiki/Ch%C4%83m_Pa', kind: 'wikipedia-vi', level: 'tertiary', accessed },
  { id: 'wiki-en-champa', title: 'Wikipedia (en) · Champa', url: 'https://en.wikipedia.org/wiki/Champa', kind: 'wikipedia-en', level: 'tertiary', accessed },
  { id: 'wiki-en-chams', title: 'Wikipedia (en) · Chams', url: 'https://en.wikipedia.org/wiki/Chams', kind: 'wikipedia-en', level: 'tertiary', accessed, note: 'Mục History có banner "factual accuracy is disputed" (02/2022).' },
  { id: 'wiki-vi-nguoi-cham', title: 'Wikipedia tiếng Việt · Người Chăm', url: 'https://vi.wikipedia.org/wiki/Ng%C6%B0%E1%BB%9Di_Ch%C4%83m', kind: 'wikipedia-vi', level: 'tertiary', accessed, note: 'Mục Trang phục không có chú thích nguồn.' },
  { id: 'wiki-vi-kate', title: 'Wikipedia tiếng Việt · Lễ hội Katé', url: 'https://vi.wikipedia.org/wiki/L%E1%BB%85_h%E1%BB%99i_Kat%C3%A9', kind: 'wikipedia-vi', level: 'tertiary', accessed, revision: 'sửa lần cuối 03/05/2025', note: 'Bài sơ khai; một nguồn duy nhất (Tuổi Trẻ, 03/10/2013).' },
  { id: 'wiki-vi-my-nghiep', title: 'Wikipedia tiếng Việt · Làng Chăm Mỹ Nghiệp', url: 'https://vi.wikipedia.org/wiki/L%C3%A0ng_d%E1%BB%87t_M%E1%BB%B9_Nghi%E1%BB%87p', kind: 'wikipedia-vi', level: 'tertiary', accessed, revision: 'sửa lần cuối 14/10/2026', note: 'Bài sơ khai, banner cần thêm chú thích (10/2021).' },
  { id: 'wiki-vi-tra-kieu', title: 'Wikipedia tiếng Việt · Trà Kiệu', url: 'https://vi.wikipedia.org/wiki/Tr%C3%A0_Ki%E1%BB%87u', kind: 'wikipedia-vi', level: 'tertiary', accessed, revision: 'oldid 75654075', note: 'Bài ghi không có nguồn tham khảo.' },
  { id: 'wiki-en-tra-kieu', title: 'Wikipedia (en) · Trà Kiệu', url: 'https://en.wikipedia.org/wiki/Tr%C3%A0_Ki%E1%BB%87u', kind: 'wikipedia-en', level: 'tertiary', accessed, revision: 'oldid 1351561244' },
  { id: 'wiki-en-cham-museum', title: 'Wikipedia (en) · Museum of Cham Sculpture', url: 'https://en.wikipedia.org/wiki/Museum_of_Cham_Sculpture', kind: 'wikipedia-en', level: 'tertiary', accessed, revision: 'oldid 1373196720' },
  { id: 'wiki-vi-cham-museum', title: 'Wikipedia tiếng Việt · Bảo tàng Điêu khắc Chăm Đà Nẵng', url: 'https://vi.wikipedia.org/wiki/B%E1%BA%A3o_t%C3%A0ng_%C4%90i%C3%AAu_kh%E1%BA%AFc_Ch%C4%83m_%C4%90%C3%A0_N%E1%BA%B5ng', kind: 'wikipedia-vi', level: 'tertiary', accessed, revision: 'oldid 75213893' },
  { id: 'wiki-vi-bau-truc', title: 'Wikipedia tiếng Việt · Làng gốm Bàu Trúc', url: 'https://vi.wikipedia.org/wiki/L%C3%A0ng_g%E1%BB%91m_B%C3%A0u_Tr%C3%BAc', kind: 'wikipedia-vi', level: 'tertiary', accessed, revision: 'oldid 75687781' },
  { id: 'wiki-vi-my-son', title: 'Wikipedia tiếng Việt · Thánh địa Mỹ Sơn', url: 'https://vi.wikipedia.org/wiki/Th%C3%A1nh_%C4%91%E1%BB%8Ba_M%E1%BB%B9_S%C6%A1n', kind: 'wikipedia-vi', level: 'tertiary', accessed, note: 'Banner cần thêm chú thích (02/2023); một tài liệu tham khảo (Trần Kỳ Phương, 1995).' },
  { id: 'wiki-en-my-son', title: 'Wikipedia (en) · Mỹ Sơn archaeological site', url: 'https://en.wikipedia.org/wiki/M%E1%BB%B9_S%C6%A1n_archaeological_site', kind: 'wikipedia-en', level: 'tertiary', accessed, revision: 'sửa lần cuối 15/10/2026' },

  // Sources already used and checked elsewhere in the repo (src/content.ts, src/journeyContent.ts).
  { id: 'repo-dsvh-apsara', title: 'Cục Di sản văn hóa · Phù điêu Apsara Trà Kiệu', url: 'https://dsvh.gov.vn/phu-dieu-apsara-tra-kieu-da-nang-22224', kind: 'official', level: 'primary', accessed: '2026-11-06' },
  { id: 'repo-unesco-pottery', title: 'UNESCO · Art of pottery-making of Chăm people', url: 'https://ich.unesco.org/en/USL/art-of-pottery-making-of-chm-people-01574', kind: 'official', level: 'primary', accessed: '2026-11-06' },
  { id: 'repo-unesco-myson', title: 'UNESCO · My Son Sanctuary (949)', url: 'https://whc.unesco.org/en/list/949/', kind: 'official', level: 'primary', accessed: '2026-11-06' },
  { id: 'repo-vtv-kate-2024', title: 'VTV · Trang phục truyền thống trong lễ hội Katê, 15/11/2024', url: 'https://vtv.vn/doi-song/trang-phuc-truyen-thong-trong-le-hoi-kate-cua-nguoi-cham-20241115103108204.htm', kind: 'press', level: 'secondary', accessed: '2026-11-04' },
  { id: 'repo-baovanhoa-my-nghiep-2023', title: 'Báo Văn Hóa · Làng Chăm Mỹ Nghiệp và nghề dệt, 02/11/2023', url: 'https://baovanhoa.vn/lang-cham-my-nghiep-hut-khach-du-lich-bang-nghe-det-truyen-thong-18637.html', kind: 'press', level: 'secondary', accessed: '2026-11-04' },
  { id: 'repo-museum-photo-2014', title: 'Daderot · Ảnh trang phục Chăm, Bảo tàng Phụ nữ Việt Nam, 04/08/2014, CC0', url: 'https://commons.wikimedia.org/wiki/File:Costume,_Cham,_Ninh_Thuan,_1994,_silk_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04100.JPG', kind: 'image', level: 'primary', accessed: '2026-11-04' },
];

export const sourceById = (id: string) => timelineSources.find(source => source.id === id);
