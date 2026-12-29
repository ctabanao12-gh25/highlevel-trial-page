import type React from 'react';
import { Icon } from './Icon';
import logoWhite from '../assets/highlevel-white.svg';

export function Setup() {
  return (
    <section className="section setup" id="setup" data-section="">
      <div className="wrap">
        <h2>Here’s how we get you set up</h2>
        <p className="with-you">
          <span className="av av-rep " data-rep-photo="">
            <svg className="person" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
              <circle cx="50" cy="39" r="17" />
              <path d="M14 104c0-23 15-38 36-38s36 15 36 38z" />
            </svg>
          </span>
          <span>
            <span className="with-rep">
              <span data-rep="">Your rep</span>
              {", your Trial Experience Rep, is with you through "}
              <span className="nb">week one</span>
              {". "}
              <span className="nb">24/7</span>
              {" support is there anytime."}
            </span>
            <span className="no-rep">
              {"Your Trial Experience Rep is with you through "}
              <span className="nb">week one</span>
              {". "}
              <span className="nb">24/7</span>
              {" support is there anytime."}
            </span>
          </span>
        </p>
        <ol className="path" data-path="">
          <li className="leg leg-1" data-leg="">
            <div className="leg-copy">
              <h3>Today</h3>
              <p>You’re in, and your next step is ready.</p>
              <ul>
                <li>
                  <Icon name="check" />
                  <span>Login details arrive by email</span>
                </li>
                <li>
                  <Icon name="check" />
                  <span>We book your kickoff call after signup</span>
                </li>
                <li>
                  <Icon name="check" />
                  <span>Your rep is one reply away</span>
                </li>
              </ul>
            </div>
            <div className="leg-art" data-card="" role="img" aria-label="An email from your rep with your login details and your kickoff on day 1">
              <div className="mail">
                <header>
                  <span className="av av-rep " data-rep-photo="">
                    <svg className="person" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                      <circle cx="50" cy="39" r="17" />
                      <path d="M14 104c0-23 15-38 36-38s36 15 36 38z" />
                    </svg>
                  </span>
                  <span>
                    <b data-rep="">Your rep</b>
                    <small>Trial Experience Rep</small>
                  </span>
                  <Icon name="mail" />
                </header>
                <b className="mail-title">You’re in, and your next step is ready.</b>
                <ul>
                  <li className="at" style={{ '--at': "0.5" } as React.CSSProperties}>
                    <Icon name="lock" />
                    <b>Login details</b>
                    <span>you@example.com</span>
                  </li>
                  <li className="at" style={{ '--at': "1.2" } as React.CSSProperties}>
                    <Icon name="calendar" />
                    <b>Fresh Start Kickoff</b>
                    <span>Day 1</span>
                  </li>
                </ul>
                <p className="mail-reply at" style={{ '--at': "1.900" } as React.CSSProperties}>
                  <span>
                    {"Reply to "}
                    <span data-rep="">your rep</span>
                  </span>
                  <Icon name="send" />
                </p>
              </div>
            </div>
          </li>
          <li className="leg leg-2" data-leg="">
            <div className="leg-copy">
              <h3>
                <span className="nb">Day 1</span>
              </h3>
              <p>We set you up, together.</p>
              <ul>
                <li>
                  <Icon name="check" />
                  <span>Join your Fresh Start Kickoff</span>
                </li>
                <li>
                  <Icon name="check" />
                  <span>Get set up and connected</span>
                </li>
                <li>
                  <Icon name="check" />
                  <span>See the tools that fit you</span>
                </li>
              </ul>
            </div>
            <div className="leg-art" data-card="" role="img" aria-label="Your domain, phone and email connect to HighLevel, which opens conversations, calendars and automation">
              <div className="hub">
                <p className="hub-top">
                  <span className="stack">
                    <span className="av av-rep " data-rep-photo="">
                      <svg className="person" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                        <circle cx="50" cy="39" r="17" />
                        <path d="M14 104c0-23 15-38 36-38s36 15 36 38z" />
                      </svg>
                    </span>
                    <span className="av av-you ">You</span>
                    <span className="hl-mark round">
                      <img src={logoWhite} alt="" />
                    </span>
                  </span>
                  <b>Fresh Start Kickoff</b>
                </p>
                <ul>
                  <li className="at" style={{ '--at': "0.3" } as React.CSSProperties}>
                    <i>
                      <Icon name="globe" />
                    </i>
                    <b>Domain</b>
                  </li>
                  <li className="at" style={{ '--at': "0.5" } as React.CSSProperties}>
                    <i>
                      <Icon name="phone" />
                    </i>
                    <b>Phone</b>
                  </li>
                  <li className="at" style={{ '--at': "0.7" } as React.CSSProperties}>
                    <i>
                      <Icon name="mail" />
                    </i>
                    <b>Email</b>
                  </li>
                </ul>
                <svg className="hub-in" viewBox="0 0 100 240" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 32C60 32 40 120 100 120M0 120H100M0 208C60 208 40 120 100 120" />
                </svg>
                <span className="hub-core">
                  <span className="hl-mark ">
                    <img src={logoWhite} alt="" />
                  </span>
                </span>
                <svg className="hub-out" viewBox="0 0 100 240" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 120C60 120 40 32 100 32M0 120H100M0 120C60 120 40 208 100 208" />
                </svg>
                <ul>
                  <li className="at" style={{ '--at': "2.4" } as React.CSSProperties}>
                    <i>
                      <Icon name="chat" />
                    </i>
                    <b>Conversations</b>
                  </li>
                  <li className="at" style={{ '--at': "2.6" } as React.CSSProperties}>
                    <i>
                      <Icon name="calendar" />
                    </i>
                    <b>Calendars</b>
                  </li>
                  <li className="at" style={{ '--at': "2.8" } as React.CSSProperties}>
                    <i>
                      <Icon name="bolt" />
                    </i>
                    <b>Automation</b>
                  </li>
                </ul>
              </div>
            </div>
          </li>
          <li className="leg leg-3" data-leg="">
            <div className="leg-copy">
              <h3>Week 1</h3>
              <p>Your first workflow goes live.</p>
              <ul>
                <li>
                  <Icon name="check" />
                  <span>Describe it, and AI builds it</span>
                </li>
                <li>
                  <Icon name="check" />
                  <span>Approve your brand</span>
                </li>
                <li>
                  <Icon name="check" />
                  <span>We submit your A2P for you</span>
                </li>
              </ul>
            </div>
            <div className="leg-art" data-card="" role="img" aria-label="A sentence becomes a workflow. It waits for your review, and so does your brand. Your A2P registration is submitted">
              <div className="ai">
                <div className="ai-ask">
                  <header>
                    <Icon name="spark" />
                    <b>Workflow AI</b>
                    <em className="at-pop" style={{ '--at': "3" } as React.CSSProperties}>For review</em>
                  </header>
                  <p>
                    <span className="typed">Text and email everyone who fills in my form</span>
                  </p>
                </div>
                <ol>
                  <li className="at" style={{ '--at': "1.7" } as React.CSSProperties}>
                    <i>
                      <Icon name="form" />
                    </i>
                    <b>Form submitted</b>
                  </li>
                  <li className="at" style={{ '--at': "2" } as React.CSSProperties}>
                    <i>
                      <Icon name="text" />
                    </i>
                    <b>Send SMS</b>
                  </li>
                  <li className="at" style={{ '--at': "2.3" } as React.CSSProperties}>
                    <i>
                      <Icon name="mail" />
                    </i>
                    <b>Send email</b>
                  </li>
                </ol>
                <div className="ai-foot">
                  <p>
                    <span>
                      <b>Your brand</b>
                      <small>For review</small>
                    </span>
                    <i className="wait at-pop" style={{ '--at': "3.600" } as React.CSSProperties}>
                      <b />
                      <b />
                    </i>
                  </p>
                  <p>
                    <span>
                      <b>A2P registration</b>
                      <small>Submitted for you</small>
                    </span>
                    <i className="u-tick on at-pop " style={{ '--at': "4.2" } as React.CSSProperties}>
                      <Icon name="check" />
                    </i>
                  </p>
                </div>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
