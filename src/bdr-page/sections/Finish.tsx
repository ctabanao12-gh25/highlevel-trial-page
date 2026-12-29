import { links } from '../links';

export function Finish() {
  return (
    <section className="finish" data-dark="">
      <div className="wrap">
        <h2>
          <span className="hl-line">No contract, no pressure.</span>
        </h2>
        <p className="sub">We’d rather earn your stay every month.</p>
        <a className="btn" href={links.plans || '#'} data-missing={links.plans ? undefined : 'plan selection link'}>
          <span>Start my 30-day trial</span>
          <svg className="icon i-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path className="shaft" d="M3 8h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="m8.5 4.2 3.8 3.8-3.8 3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
