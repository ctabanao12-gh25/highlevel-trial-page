import logoWhite from '../assets/highlevel-white.svg';
import logoBlack from '../assets/highlevel-black.svg';
import { links } from '../links';

export function Navigation() {
  return (
    <header className="nav" data-nav="">
      <div className="nav-bar">
        <a className="logo" href="https://www.gohighlevel.com/" aria-label="HighLevel">
          <img className="on-dark" src={logoWhite} alt="" width={132} height={30} />
          <img className="on-light" src={logoBlack} alt="" width={132} height={30} />
        </a>
        <nav id="nav-links" aria-label="On this page">
          <a href="#setup">How we get you set up</a>
          <a href="#support">Your support team</a>
          <a href="#terms">The terms</a>
        </nav>
        <a className="btn btn-s" href={links.plans || '#'} data-missing={links.plans ? undefined : 'plan selection link'}>
          <span>Start my 30-day trial</span>
          <svg className="icon i-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path className="shaft" d="M3 8h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="m8.5 4.2 3.8 3.8-3.8 3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <button className="nav-menu" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Menu" data-nav-menu="">
          <i />
          <i />
        </button>
      </div>
    </header>
  );
}
