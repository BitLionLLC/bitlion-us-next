import { COMPANY_URL, LEGAL_NAME } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <nav aria-label="Site">
        <a href={COMPANY_URL}>thebitlion.com</a>
      </nav>
      <p className="copyright">
        © {new Date().getFullYear()} {LEGAL_NAME}
      </p>
    </footer>
  );
}
