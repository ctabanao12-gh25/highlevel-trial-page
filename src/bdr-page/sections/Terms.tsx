import type React from 'react';
import logoWhite from '../assets/highlevel-white.svg';
import { Icon } from './Icon';

export function Terms() {
  return (
    <section className="section terms" id="terms" data-section="">
      <div className="wrap">
        <h2>The terms you talked through</h2>
        <dl>
          <div className="term term-card" data-card="">
            <dt>Trial and card</dt>
            <dd>
              {"30 days free on any plan. A card is required to start. You are not billed for your plan until "}
              <span className="nb">day 31</span>
              .
            </dd>
            <dd className="term-art" aria-hidden="true">
              <div className="tm-card">
                <img src={logoWhite} alt="" />
                <i className="chip" />
                <span>{"•••• •••• •••• ••••"}</span>
              </div>
            </dd>
          </div>
          <div className="term term-usage" data-card="">
            <dt>Usage</dt>
            <dd>Phone, SMS, email, and A2P registration fees bill as you use them, including during the trial.</dd>
            <dd className="term-art" aria-hidden="true">
              <ul className="tm-usage">
                <li className="at" style={{ '--at': "0.3" } as React.CSSProperties}>
                  <i>
                    <Icon name="phone" />
                  </i>
                  <b>Phone</b>
                </li>
                <li className="at" style={{ '--at': "0.52" } as React.CSSProperties}>
                  <i>
                    <Icon name="text" />
                  </i>
                  <b>SMS</b>
                </li>
                <li className="at" style={{ '--at': "0.74" } as React.CSSProperties}>
                  <i>
                    <Icon name="mail" />
                  </i>
                  <b>Email</b>
                </li>
                <li className="at" style={{ '--at': "0.96" } as React.CSSProperties}>
                  <i>
                    <Icon name="shield" />
                  </i>
                  <b>A2P registration</b>
                </li>
              </ul>
            </dd>
          </div>
          <div className="term term-cancel" data-card="">
            <dt>Cancel</dt>
            <dd>Anytime from inside the platform, including during the trial.</dd>
            <dd className="term-art" aria-hidden="true">
              <div className="tm-win">
                <header>
                  <Icon name="card" />
                  <b>Billing</b>
                </header>
                <p>
                  <span>
                    <b>Your plan</b>
                    <small>30-day trial</small>
                  </span>
                  <em>Cancel</em>
                </p>
              </div>
              <span className="tm-hand">
                <svg className="hand" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 2.800 20.200 10 13 12.600 9.800 19.800z" fill="currentColor" stroke="#fff" strokeWidth="1.600" strokeLinejoin="round" />
                </svg>
              </span>
            </dd>
          </div>
          <div className="term term-fresh" data-card="">
            <dt>New account</dt>
            <dd>Your old account is gone, so this one starts fresh on current pricing, with the same import options as any new account.</dd>
            <dd className="term-art" aria-hidden="true">
              <div className="tm-win">
                <header>
                  <span className="hl-mark ">
                    <img src={logoWhite} alt="" />
                  </span>
                  <b>New account</b>
                </header>
                <p>
                  <i className="u-tick on at-pop" style={{ '--at': "0.6" } as React.CSSProperties}>
                    <Icon name="check" />
                  </i>
                  <b>Current pricing</b>
                </p>
                <p>
                  <i className="u-tick on at-pop" style={{ '--at': "1" } as React.CSSProperties}>
                    <Icon name="check" />
                  </i>
                  <b>Import options</b>
                </p>
              </div>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
