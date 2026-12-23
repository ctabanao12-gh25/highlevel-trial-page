import logoWhite from '../assets/highlevel-white.svg';

export function Footer() {
  return (
    <footer className="footer" data-dark="">
      <div className="wrap">
        <img src={logoWhite} alt="HighLevel" width={115} height={26} loading="lazy" />
        <p>© 2026 HighLevel. All rights reserved.</p>
        <nav aria-label="Legal">
          <a href="https://www.gohighlevel.com/privacy-policy">Privacy Policy</a>
          <a href="https://www.gohighlevel.com/terms-of-service">Terms of Service</a>
        </nav>
      </div>
    </footer>
  );
}
