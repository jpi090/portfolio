import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer mono">
      <span>
        © {new Date().getFullYear()} {site.fullName} · {site.name}
      </span>
      <span>Full stack developer &amp; artist</span>
    </footer>
  );
}
