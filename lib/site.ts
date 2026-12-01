import {
  BsAward,
  BsGlobeAmericas,
  BsJournalText,
  BsPassport,
} from "react-icons/bs";

export const SITE_URL = "https://ebsaigon.com";
export const SITE_NAME = "EBS Sài Gòn";

// Blog images live on ImageKit, mirroring the local folder public/assets/img/blog/<slug>/…
// Change this one line to move them elsewhere (then run scripts/fb-to-posts.mjs --force,
// or replace the prefix in content/posts/*.md).
export const IMAGE_CDN = "https://ik.imagekit.io/thaivanloidn";

// Absolute URL for a site path or an already-absolute image URL (JSON-LD needs absolute).
export function absoluteUrl(src: string) {
  return /^https?:\/\//.test(src) ? src : `${SITE_URL}${src}`;
}

export const SERVICES = [
  {
    icon: BsGlobeAmericas,
    title: "Tư vấn du học Mỹ - Canada - Úc",
    text: "Chọn quốc gia, trường và ngành hợp với năng lực, ngân sách và định hướng nghề nghiệp; lên lộ trình hồ sơ cho từng kỳ nhập học.",
  },
  {
    icon: BsAward,
    title: "Apply học bổng các nước",
    text: "Tìm học bổng của trường và chính phủ, góp ý bài luận, thư giới thiệu và luyện phỏng vấn để hồ sơ nổi bật.",
  },
  {
    icon: BsJournalText,
    title: "Dạy IELTS - TOEFL - PTE",
    text: "Lớp nhỏ hoặc kèm 1:1, bám sát dạng đề, xếp lịch học theo hạn nộp hồ sơ để có điểm đầu vào đúng lúc.",
  },
  {
    icon: BsPassport,
    title: "Visa Mỹ - Canada - Úc",
    text: "Hướng dẫn chuẩn bị giấy tờ, chứng minh tài chính và luyện phỏng vấn để nộp visa đầy đủ, tự tin.",
  },
];

export const CONTACT = {
  phone: "0987.765.646",
  phoneHref: "tel:+84987765646",
  email: "saigonewyork@gmail.com",
  website: "ebsaigon.com",
  address:
    "B5.44 Tòa nhà Charmington La Pointe, 181 Cao Thắng, Phường Hòa Hưng, TP. Hồ Chí Minh",
};
