import Link from "next/link";
import { site } from "@/content/site";
import { Monogram } from "./monogram";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <Monogram size={34} />
          <p>
            © {new Date().getFullYear()} {site.name}. Every number here links to its source, and the site keeps
            working offline once you have opened it.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={site.github} className="link-underline hover:text-text">GitHub</a>
          <a href={site.linkedin} className="link-underline hover:text-text">LinkedIn</a>
          <Link href="/#contact" className="link-underline hover:text-text">Email</Link>
          <Link href="#top" className="link-underline hover:text-text">Back to top ↑</Link>
        </div>
      </div>
    </footer>
  );
}
