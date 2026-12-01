import type { Metadata } from "next";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  BsArrowRight,
  BsEnvelope,
  BsGeoAlt,
  BsGlobe2,
  BsTelephone,
} from "react-icons/bs";
import { CONTACT, SERVICES, SITE_NAME, SITE_URL } from "@/lib/site";
import PageTitle from "../components/PageTitle";

const DESCRIPTION = `Liên hệ ${SITE_NAME} để được tư vấn du học Mỹ, Canada, Úc, học bổng, luyện thi IELTS - TOEFL - PTE và visa. Hotline ${CONTACT.phone}.`;

export const metadata: Metadata = {
  title: "Liên hệ",
  description: DESCRIPTION,
  alternates: { canonical: "/lien-he" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: SITE_NAME,
    url: "/lien-he",
    title: `Liên hệ | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: ["/assets/img/thumbnail.png"],
  },
};

const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.address)}&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`;

const ITEMS: { icon: IconType; label: string; value: string; href: string; external?: boolean }[] = [
  { icon: BsTelephone, label: "Hotline", value: CONTACT.phone, href: CONTACT.phoneHref },
  { icon: BsEnvelope, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: BsGeoAlt, label: "Địa chỉ", value: CONTACT.address, href: MAP_LINK, external: true },
  { icon: BsGlobe2, label: "Website", value: CONTACT.website, href: `https://${CONTACT.website}/` },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${SITE_URL}/lien-he`,
  name: `Liên hệ ${SITE_NAME}`,
  inLanguage: "vi",
  about: { "@id": `${SITE_URL}/#organization` },
};

export default function ContactPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageTitle
        title="Liên hệ"
        description="Gọi hotline hoặc ghé văn phòng EBS để được tư vấn lộ trình du học, học bổng, luyện thi và visa phù hợp với bạn."
        crumbs={[{ href: "/", label: "Trang chủ" }, { label: "Liên hệ" }]}
      />

      <section className="py-[60px]">
        <div className="container-bs grid gap-8 lg:grid-cols-[5fr_7fr]">
          <div className="flex flex-col gap-4">
            <address className="grid gap-4 not-italic">
              {ITEMS.map(({ icon: Icon, label, value, href, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-start gap-4 rounded-2xl bg-light p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)]"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-xl text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium tracking-[0.6px] text-default/65 uppercase">
                      {label}
                    </span>
                    <span className="mt-0.5 block font-heading font-bold break-words text-heading">
                      {value}
                    </span>
                  </span>
                </a>
              ))}
            </address>

            <div className="rounded-2xl bg-heading p-6 text-white">
              <p className="font-heading text-lg font-bold">EBS có thể giúp bạn</p>
              <ul className="mt-3 space-y-1.5 text-white/80">
                {SERVICES.map((s) => (
                  <li key={s.title}>
                    <Link href="/#dich-vu" className="transition-colors hover:text-accent">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <a
                href={CONTACT.phoneHref}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold transition-colors hover:bg-[#a6303d]"
              >
                Gọi tư vấn ngay <BsArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="min-h-[360px] overflow-hidden rounded-2xl shadow-[0_15px_40px_rgb(57_71_87/0.15)]">
            <iframe
              src={MAP_SRC}
              title={`Bản đồ văn phòng ${SITE_NAME}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full min-h-[360px] border-0"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
