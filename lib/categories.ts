export type Category = {
  slug: string;
  name: string;
  description: string;
};

// Add a category here, then use its slug in a post's `category` frontmatter.
export const CATEGORIES: Category[] = [
  {
    slug: "du-hoc-my",
    name: "Du học Mỹ",
    description:
      "Kinh nghiệm chọn trường, chọn ngành và lộ trình du học Mỹ từ trung học đến đại học.",
  },
  {
    slug: "du-hoc-canada",
    name: "Du học Canada",
    description:
      "Thông tin về college, đại học và cách lập kế hoạch du học Canada.",
  },
  {
    slug: "du-hoc-uc",
    name: "Du học Úc",
    description:
      "Chọn trường, chi phí và cuộc sống du học sinh tại Úc.",
  },
  {
    slug: "hoc-bong",
    name: "Học bổng",
    description:
      "Cách tìm, chuẩn bị hồ sơ và apply học bổng du học các nước.",
  },
  {
    slug: "luyen-thi",
    name: "IELTS - TOEFL - PTE",
    description:
      "Mẹo luyện thi và cách chọn bài thi tiếng Anh phù hợp với hồ sơ du học.",
  },
  {
    slug: "visa",
    name: "Visa",
    description:
      "Chuẩn bị hồ sơ, chứng minh tài chính và phỏng vấn visa Mỹ, Canada, Úc.",
  },
  {
    slug: "tin-tuc",
    name: "Tin tức EBS",
    description:
      "Hoạt động, sự kiện và thông báo mới nhất từ EBS Sài Gòn.",
  },
];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
