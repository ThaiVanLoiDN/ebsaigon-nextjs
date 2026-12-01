import Image from "next/image";
import Link from "next/link";
import { getUsedCategories } from "@/lib/posts";
import { CONTACT, SERVICES } from "@/lib/site";

const heading =
  "relative pb-3 font-heading text-base font-bold text-white";

export default function Footer() {
  return (
    <footer className="relative bg-heading pb-[50px] text-sm text-white">
      <div className="container-bs border-t border-white/10 pt-[50px]">
        <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-[4fr_3fr_3fr_4fr]">
          <div className="md:col-span-3 lg:col-span-1">
            <Link
              href="/"
              className="mb-6 flex items-center"
              title="Trang chủ EBS"
            >
              <Image
                src="/assets/img/logo-sm.png"
                alt="Logo EBS Sài Gòn"
                width={40}
                height={40}
                className="mr-1.5 h-auto max-h-10 w-auto"
              />
            </Link>
            <p className="mb-4 font-heading">
              EBS Sài Gòn đồng hành cùng học viên Việt Nam trên hành trình du
              học Mỹ, Canada, Úc: từ luyện thi tiếng Anh, săn học bổng đến khi
              nhận visa.
            </p>
          </div>

          <div>
            <h4 className={heading}>Dịch vụ</h4>
            <ul className="space-y-1.5">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <Link
                    href="/#dich-vu"
                    className="transition-colors hover:text-accent"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={heading}>Chuyên mục</h4>
            <ul className="space-y-1.5">
              {getUsedCategories().map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/chuyen-muc/${c.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={heading}>
              <Link href="/lien-he" className="transition-colors hover:text-accent">
                Liên hệ
              </Link>
            </h4>
            <address className="not-italic [&_a]:transition-colors [&_a]:hover:text-accent [&_p]:mb-1.5">
              <p>
                <strong>Website:</strong>{" "}
                <a href={`https://${CONTACT.website}/`}>{CONTACT.website}</a>
              </p>
              <p>
                <strong>Hotline:</strong>{" "}
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </p>
              <p>
                <strong>Địa chỉ:</strong>{" "}
                <span>{CONTACT.address}</span>
              </p>
            </address>
          </div>
        </div>
      </div>
    </footer>
  );
}
