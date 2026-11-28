import { getLegalLinks } from "@/lib/legal";
import { Brand } from "./brand";
import { FooterNav } from "./footer-nav";
import { Text } from "./language";

export async function Footer() {
  const { terms, privacy } = await getLegalLinks();

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <Brand />
          <FooterNav />
          <ul className="legal-links">
            <li><a href="https://www.livroreclamacoes.pt/Inicio/"><Text id="complaints" /></a></li>
            {terms && <li><a href={terms}><Text id="terms" /></a></li>}
            {privacy && <li><a href={privacy}><Text id="privacy" /></a></li>}
          </ul>
        </div>
        <div className="footer-bottom">
          <p><Text id="copyright" /></p>
          <a href="https://intelis.pt"><Text id="credit" /></a>
        </div>
      </div>
    </footer>
  );
}
