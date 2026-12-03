import { site } from "@/data/site";
import { Wave } from "@/components/Shapes";

export default function Footer() {
  return (
    <footer className="footer mono">
      <Wave fill="var(--ink)" />
      <span>
        © {new Date().getFullYear()} {site.fullName} · {site.name}
      </span>
      <span>Full stack developer &amp; artist</span>
    </footer>
  );
}
