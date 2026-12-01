import Link from "next/link";
import type { ReactNode } from "react";

type Crumb = { href?: string; label: string };

export default function PageTitle({
  title,
  description,
  crumbs,
  narrow = false,
}: {
  title: ReactNode;
  description?: string;
  crumbs: Crumb[];
  /** Match the 800px reading column of article pages */
  narrow?: boolean;
}) {
  return (
    <div className="bg-light py-10 lg:py-14">
      <div className="container-bs">
        <div className={narrow ? "mx-auto max-w-[800px]" : undefined}>
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex flex-wrap text-sm text-default/70">
              {crumbs.map((c, i) => (
                <li
                  key={i}
                  className="[&+&]:pl-2.5 [&+&]:before:pr-2.5 [&+&]:before:text-default/30 [&+&]:before:content-['/']"
                >
                  {c.href ? (
                    <Link href={c.href} className="hover:text-accent">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="font-heading text-[1.75rem] leading-[1.25] font-bold text-heading md:text-[2.25rem]">
            {title}
          </h1>
          {description && (
            <p className="mt-3 max-w-3xl leading-[1.75] text-default/80">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
