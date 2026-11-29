import Image from "next/image";
import Link from "next/link";
import {
  BsAward,
  BsBuildings,
  BsGlobeAmericas,
  BsJournalText,
  BsMortarboardFill,
  BsPassport,
} from "react-icons/bs";
import Header from "./components/Header";
import Reveal from "./components/Reveal";
import ScrollTop from "./components/ScrollTop";
import UniversityMap from "./components/UniversityMap";

const SITE = "https://ebsaigon.com/";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": `${SITE}#organization`,
      name: "EBS Sài Gòn",
      alternateName: "EBS",
      url: SITE,
      logo: `${SITE}assets/img/logo.png`,
      image: `${SITE}assets/img/thumbnail.png`,
      description:
        "Tư vấn du học Mỹ, Canada, Úc; apply học bổng các nước; dạy IELTS, TOEFL, PTE và hỗ trợ hồ sơ visa Mỹ, Canada, Úc cho học sinh, sinh viên Việt Nam.",
      telephone: "+84987765646",
      email: "saigonewyork@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "B5.44 Tòa nhà Charmington La Pointe, 181 Cao Thắng, Phường Hòa Hưng",
        addressLocality: "TP. Hồ Chí Minh",
        addressRegion: "Hồ Chí Minh",
        addressCountry: "VN",
      },
      areaServed: "VN",
      knowsAbout: [
        "Du học Mỹ",
        "Du học Canada",
        "Du học Úc",
        "Học bổng du học",
        "Luyện thi IELTS",
        "Luyện thi TOEFL",
        "Luyện thi PTE",
        "Visa du học",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+84987765646",
        email: "saigonewyork@gmail.com",
        contactType: "customer service",
        availableLanguage: ["vi", "en"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}#website`,
      url: SITE,
      name: "EBS Sài Gòn",
      inLanguage: "vi",
      publisher: { "@id": `${SITE}#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE}#webpage`,
      url: SITE,
      name: "Du học Mỹ, Canada, Úc – Học bổng, IELTS, Visa | EBS Sài Gòn",
      inLanguage: "vi",
      isPartOf: { "@id": `${SITE}#website` },
      about: { "@id": `${SITE}#organization` },
      primaryImageOfPage: `${SITE}assets/img/education/showcase-1.webp`,
    },
  ],
};

const STATS = [
  { value: "8+", label: "Năm kinh nghiệm" },
  { value: "1:1", label: "Lộ trình cá nhân hóa" },
  { value: "3", label: "Quốc gia trọng điểm" },
];

const SERVICES = [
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

const US_SCHOOLS = [
  "UIC (Chicago)",
  "Highline College (Washington)",
  "Seattle University (Washington)",
  "UNT (Texas)",
  "FIU (Florida)",
  "USC (South Carolina)",
  "Xavier University (Ohio)",
  "CATS Academy Boston (Massachusetts)",
];

const REASONS = [
  {
    title: "Một đầu mối cho cả hành trình",
    text: "Luyện thi, chọn trường, học bổng và visa được lên kế hoạch cùng lúc, không chồng chéo thời hạn.",
  },
  {
    title: "Học bổng được tính từ đầu",
    text: "Danh sách trường được chọn dựa trên cơ hội học bổng thực tế để giảm chi phí cho gia đình.",
  },
  {
    title: "Luyện thi đúng mục tiêu",
    text: "Điểm IELTS, TOEFL, PTE cần đạt được đặt theo yêu cầu của chính những trường bạn sẽ nộp.",
  },
  {
    title: "Đồng hành cả sau khi nhận visa",
    text: "Hỗ trợ chuyển trường, chuyển bang hoặc đổi ngành khi cần, và luôn cập nhật cho phụ huynh.",
  },
];

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-7 py-[13px] text-[0.95rem] font-semibold text-white transition-all duration-300";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main>
        {/* Hero */}
        <section id="ebs" className="overflow-clip">
          <div className="container-bs">
            <div className="grid items-center gap-6 pt-[60px] pb-10 text-center lg:grid-cols-2 lg:pt-20 lg:pb-[60px] lg:text-left xl:gap-12">
              <Reveal animation="fade-right" delay={100}>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent/12 px-[18px] py-2 text-[0.82rem] font-semibold text-accent">
                  <BsMortarboardFill className="text-base" />
                  <span>Du học · Học bổng · Luyện thi · Visa</span>
                </div>
                <h1 className="font-heading text-heading mb-5 text-[1.9rem] leading-[1.15] font-extrabold sm:text-[2.4rem] lg:text-5xl">
                  Tư vấn du học{" "}
                  <span className="whitespace-nowrap">Mỹ - Canada - Úc</span>
                </h1>
                <p className="mb-7 text-[1.05rem] leading-[1.75] text-default/80">
                  Từ buổi học IELTS đầu tiên đến ngày nhận visa: EBS giúp bạn
                  chọn trường, săn học bổng, đạt điểm tiếng Anh và hoàn thiện
                  hồ sơ visa, tất cả trong một lộ trình.
                </p>

                <div className="mb-8 flex flex-wrap items-center justify-center gap-[15px] rounded-xl bg-white px-6 py-[18px] shadow-[0_4px_20px_rgba(0,0,0,0.06)] sm:flex-nowrap sm:gap-0">
                  {STATS.map((s, i) => (
                    <div key={s.label} className="contents">
                      {i > 0 && (
                        <div className="hidden h-10 w-px shrink-0 bg-default/15 sm:block" />
                      )}
                      <div className="min-w-20 flex-none text-center sm:flex-1">
                        <strong className="block font-heading text-[1.85rem] leading-[1.1] font-extrabold text-accent">
                          {s.value}
                        </strong>
                        <span className="mt-1 block text-xs font-medium tracking-[0.6px] text-default/65 uppercase">
                          {s.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                  <a
                    href="#lien-he"
                    title="Liên hệ tư vấn với EBS"
                    className={`${btnPrimary} w-full hover:-translate-y-[3px] hover:bg-accent/85 hover:shadow-[0_8px_25px_rgb(195_57_72/0.45)] sm:w-auto`}
                  >
                    Đăng ký tư vấn
                  </a>
                  <a
                    href="#dich-vu"
                    title="Xem các dịch vụ của EBS"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-7 py-[13px] text-[0.95rem] font-semibold text-default shadow-[0_4px_15px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-[3px] hover:text-accent hover:shadow-[0_8px_25px_rgba(0,0,0,0.12)] sm:w-auto"
                  >
                    Xem dịch vụ
                  </a>
                </div>
              </Reveal>

              <Reveal animation="zoom-in" delay={200}>
                <div className="mx-auto max-w-[85%] lg:max-w-none">
                  <Image
                    src="/assets/img/education/showcase-1.webp"
                    alt="Khuôn viên trường đại học tại Mỹ - tư vấn du học cùng EBS"
                    width={1920}
                    height={1080}
                    priority
                    sizes="(min-width: 992px) 50vw, 85vw"
                    className="h-[350px] w-full rounded-[20px] object-cover shadow-[0_25px_60px_rgba(0,0,0,0.18)] lg:h-[400px] xl:h-[480px]"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Dịch vụ */}
        <section id="dich-vu" className="overflow-clip py-[60px]">
          <div className="container-bs">
            <div className="grid gap-12 lg:grid-cols-12">
              <Reveal
                animation="fade-right"
                delay={150}
                className="lg:col-span-5"
              >
                <div className="relative h-full min-h-[350px] overflow-hidden rounded-2xl lg:min-h-[420px]">
                  <Image
                    src="/assets/img/education/campus-8.webp"
                    alt="Dịch vụ du học, học bổng, luyện thi và visa của EBS"
                    fill
                    sizes="(min-width: 992px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>

              <Reveal
                animation="fade-left"
                delay={200}
                className="flex flex-col justify-center lg:col-span-7"
              >
                <span className="relative mb-3 inline-block pl-10 text-[0.85rem] font-semibold tracking-[2px] text-accent uppercase before:absolute before:top-1/2 before:left-0 before:h-0.5 before:w-7 before:-translate-y-1/2 before:bg-accent">
                  Dịch vụ của EBS
                </span>
                <h2 className="font-heading text-heading mb-5 text-[1.7rem] leading-[1.25] font-bold sm:text-[2.2rem]">
                  Trọn gói từ luyện thi đến visa
                </h2>
                <p className="mb-2.5 leading-[1.75] text-default/80">
                  Hồ sơ du học chỉ mạnh khi điểm tiếng Anh, bài luận học bổng và
                  giấy tờ visa cùng kể một câu chuyện. Vì vậy EBS làm cả bốn
                  việc, để bạn không phải chạy qua nhiều nơi.
                </p>

                <div className="mt-4 grid gap-6 sm:grid-cols-2">
                  {SERVICES.map(({ icon: Icon, title, text }) => (
                    <div
                      key={title}
                      className="h-full rounded-xl border-t-[3px] border-accent bg-white p-6 shadow-[0_4px_20px_rgb(57_71_87/0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(57_71_87/0.15)]"
                    >
                      <Icon className="mb-3.5 text-[28px] text-accent" />
                      <h4 className="font-heading text-heading mb-2.5 text-[1.15rem] font-bold">
                        {title}
                      </h4>
                      <p className="text-[0.9rem] leading-[1.65] text-default/75">
                        {text}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Du học Mỹ, Canada, Úc */}
        <section
          id="du-hoc-my-canada-uc"
          className="overflow-clip bg-light py-[60px]"
        >
          <Reveal className="container-bs" delay={100}>
            <div className="pb-[60px] text-center">
              <h2 className="font-heading text-heading relative mb-5 pb-5 text-[32px] font-bold before:absolute before:inset-x-0 before:bottom-px before:mx-auto before:h-px before:w-40 before:bg-default/40 after:absolute after:inset-x-0 after:bottom-0 after:mx-auto after:h-[3px] after:w-[60px] after:bg-accent">
                Du học Mỹ, Canada, Úc
              </h2>
              <p className="text-[calc(1.475rem+2.7vw)] leading-[1.2] xl:text-[3.5rem]">
                <span>🇺🇸</span> <span>🇨🇦</span> <span>🇦🇺</span>
              </p>
              <p className="mx-auto max-w-3xl">
                Từ đại học, college đến trung học nội trú, EBS giúp bạn chọn
                trường theo ngành học, học phí và cơ hội học bổng, rồi đi cùng
                bạn đến khi có visa.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <UniversityMap />
              </div>
              <div className="lg:col-span-4">
                <div className="h-full rounded-[14px] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_35px_rgb(57_71_87/0.12)]">
                  <h3 className="font-heading text-heading relative mb-3.5 inline-flex items-center pb-2 text-xl font-bold tracking-[0.2px] after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[62px] after:rounded-full after:bg-linear-90 after:from-[#0d6efd] after:to-[#6ea8fe]">
                    <BsBuildings
                      className="mr-2 text-[#0d6efd]"
                      aria-hidden="true"
                    />
                    Các trường liên kết tại Mỹ
                  </h3>
                  <ul>
                    {US_SCHOOLS.map((name) => (
                      <li
                        key={name}
                        className="flex items-center gap-2 border-b border-black/[0.125] py-2 last:border-b-0"
                      >
                        <BsMortarboardFill className="shrink-0 text-[#0d6efd]" />
                        <span>{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Vì sao chọn EBS */}
        <section id="vi-sao-chon-ebs" className="overflow-clip py-[60px]">
          <div className="container-bs">
            <div className="mt-12 grid items-center gap-6 pt-6 lg:grid-cols-2 lg:gap-0">
              <Reveal animation="fade-right" delay={200}>
                <div className="relative px-4 py-6 md:p-8">
                  <div className="group overflow-hidden rounded-2xl shadow-[0_15px_40px_rgb(57_71_87/0.15)]">
                    <Image
                      src="/assets/img/education/campus-8.webp"
                      alt="Khuôn viên trường đại học quốc tế"
                      width={1024}
                      height={683}
                      sizes="(min-width: 992px) 50vw, 100vw"
                      className="w-full transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="group absolute right-0 bottom-0 w-1/2 overflow-hidden rounded-xl border-[5px] border-white shadow-[0_10px_30px_rgb(57_71_87/0.2)] md:w-[45%]">
                    <Image
                      src="/assets/img/education/students-3.webp"
                      alt="Du học sinh Việt Nam trong hoạt động tại trường"
                      width={1024}
                      height={683}
                      sizes="(min-width: 992px) 25vw, 50vw"
                      className="w-full transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute top-0 left-0 rounded-xl bg-accent px-6 py-5 text-center text-white shadow-[0_8px_25px_rgb(195_57_72/0.4)]">
                    <span className="block font-heading text-[2rem] leading-none font-black">
                      Du học
                    </span>
                    <span className="mt-1.5 block text-[0.7rem] font-semibold tracking-[1px] uppercase">
                      Cùng EBS
                    </span>
                  </div>
                </div>
              </Reveal>

              <Reveal animation="fade-left" delay={300}>
                <div className="lg:pl-8">
                  <h2 className="font-heading text-heading mb-5 text-[1.75rem] leading-[1.25] font-bold md:text-[2.25rem]">
                    Vì sao chọn EBS
                  </h2>
                  <p className="mb-8 text-[1.05rem] leading-[1.8] text-default/85">
                    Chỉ làm việc với một đội ngũ duy nhất nên điểm thi, bài luận
                    và câu trả lời phỏng vấn visa của bạn luôn nhất quán, và
                    phụ huynh luôn biết hồ sơ đang ở bước nào.
                  </p>

                  <div className="mb-6 [&>*:last-child>div]:mb-0 [&>*:last-child>div]:border-b-0 [&>*:last-child>div]:pb-0">
                    {REASONS.map((r, i) => (
                      <Reveal key={r.title} delay={350 + i * 50}>
                        <div className="group mb-6 flex items-start border-b border-default/10 pb-6">
                          <div className="mr-5 flex size-12 shrink-0 items-center justify-center rounded-full bg-accent/12 font-heading text-[0.9rem] font-extrabold text-accent transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                            {String(i + 1).padStart(2, "0")}
                          </div>
                          <div>
                            <h5 className="font-heading text-heading mb-1 text-[1.05rem] font-bold">
                              {r.title}
                            </h5>
                            <p className="text-[0.9rem] leading-normal text-default/70">
                              {r.text}
                            </p>
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-4">
                    <a
                      href="#lien-he"
                      title="Liên hệ tư vấn với EBS"
                      className={`${btnPrimary} px-8 py-3.5 hover:bg-[#a6303d] hover:shadow-[0_8px_20px_rgb(195_57_72/0.4)]`}
                    >
                      Đăng ký tư vấn
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        id="lien-he"
        className="relative bg-heading pb-[50px] text-sm text-white"
      >
        <div className="container-bs border-t border-white/10 pt-[50px]">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-[5fr_3fr_5fr]">
            <div className="md:col-span-2 lg:col-span-1">
              <Link
                href="/"
                className="mb-6 flex items-center"
                title="Trang chủ EBS"
              >
                <Image
                  src="/assets/img/logo.png"
                  alt="Logo EBS Sài Gòn"
                  width={40}
                  height={40}
                  className="mr-1.5 h-auto max-h-10 w-auto"
                />
              </Link>
              <p className="mb-4 font-heading">
                EBS Sài Gòn đồng hành cùng học viên Việt Nam trên hành trình du
                học Mỹ, Canada, Úc: từ luyện thi tiếng Anh, săn học bổng đến
                khi nhận visa.
              </p>
            </div>

            <div className="text-center md:text-left">
              <h4 className="relative pb-3 font-heading text-base font-bold text-white">
                Dịch vụ
              </h4>
              <ul className="space-y-1.5">
                {SERVICES.map((s) => (
                  <li key={s.title}>
                    <a
                      href="#dich-vu"
                      className="transition-colors hover:text-accent"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center md:text-left">
              <h4 className="relative pb-3 font-heading text-base font-bold text-white">
                Liên hệ
              </h4>
              <address className="not-italic [&_a]:transition-colors [&_a]:hover:text-accent [&_p]:mb-1.5">
                <p>
                  <strong>Website:</strong>{" "}
                  <a href="https://ebsaigon.com/">ebsaigon.com</a>
                </p>
                <p>
                  <strong>Hotline:</strong>{" "}
                  <a href="tel:+84987765646">0987.765.646</a>
                </p>
                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:saigonewyork@gmail.com">
                    saigonewyork@gmail.com
                  </a>
                </p>
                <p>
                  <strong>Địa chỉ:</strong>{" "}
                  <span>
                    B5.44 Tòa nhà Charmington La Pointe, 181 Cao Thắng,
                    <br />
                    Phường Hòa Hưng, TP. Hồ Chí Minh
                  </span>
                </p>
              </address>
            </div>
          </div>
        </div>
      </footer>

      <ScrollTop />
    </>
  );
}
