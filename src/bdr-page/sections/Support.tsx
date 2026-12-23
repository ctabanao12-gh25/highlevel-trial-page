import type React from 'react';
import { Icon } from './Icon';
import logoWhite from '../assets/highlevel-white.svg';

export function Support() {
  return (
    <section className="section support" id="support" data-section="">
      <div className="wrap">
        <h2>Your support team</h2>
        <ul className="helps">
          <li className="help help-rep" data-card="">
            <div className="help-copy">
              <h3>Your Trial Experience Rep</h3>
              <p>
                <span className="with-rep">
                  <span data-rep="">Your rep</span>
                  {" is your main point of contact."}
                </span>
                <span className="no-rep">Your main point of contact, one reply away.</span>
              </p>
            </div>
            <div className="help-art" aria-hidden="true">
              <div className="hp-card">
                <span className="hp-photo" data-rep-photo="">
                  <svg className="person" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <circle cx="50" cy="39" r="17" />
                    <path d="M14 104c0-23 15-38 36-38s36 15 36 38z" />
                  </svg>
                  <mark>
                    <span className="with-rep">
                      <span data-rep="" />
                      ’s photo goes here
                    </span>
                    <span className="no-rep">Photo goes here</span>
                  </mark>
                </span>
                <div className="hp-top">
                  <b data-rep="">Your rep</b>
                  <small>Trial Experience Rep</small>
                </div>
                <div className="hp-acts">
                  <span>
                    <Icon name="chat" />
                    Message
                  </span>
                  <span>
                    <Icon name="phone" />
                    Call
                  </span>
                  <span>
                    <Icon name="mail" />
                    Email
                  </span>
                </div>
                <ul className="hp-facts">
                  <li>
                    <Icon name="users" />
                    <b>Main point of contact</b>
                    <i className="u-tick on at-pop" style={{ '--at': "0.6" } as React.CSSProperties}>
                      <Icon name="check" />
                    </i>
                  </li>
                  <li>
                    <Icon name="chat" />
                    <b>One reply away</b>
                    <i className="u-tick on at-pop" style={{ '--at': "1.1" } as React.CSSProperties}>
                      <Icon name="check" />
                    </i>
                  </li>
                </ul>
              </div>
            </div>
          </li>
          <li className="help help-kickoff" data-card="">
            <div className="help-copy">
              <h3>Fresh Start Kickoff</h3>
              <p>
                {"Live team setup on "}
                <span className="nb">day 1</span>
                .
              </p>
            </div>
            <div className="help-art" aria-hidden="true">
              <div className="hp-call">
                <header>
                  <b>Fresh Start Kickoff</b>
                  <em>Day 1</em>
                </header>
                <div className="hp-grid">
                  <span className="talk">
                    <span className="av av-rep huge" data-rep-photo="">
                      <svg className="person" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                        <circle cx="50" cy="39" r="17" />
                        <path d="M14 104c0-23 15-38 36-38s36 15 36 38z" />
                      </svg>
                    </span>
                    <small data-rep="">Your rep</small>
                  </span>
                  <span className="at" style={{ '--at': "0.5" } as React.CSSProperties}>
                    <span className="hl-mark round big">
                      <img src={logoWhite} alt="" />
                    </span>
                    <small>HighLevel team</small>
                  </span>
                  <span className="at" style={{ '--at': "1.1" } as React.CSSProperties}>
                    <span className="av av-you big">You</span>
                    <small>You</small>
                  </span>
                </div>
                <footer>
                  <i>
                    <Icon name="mic" />
                  </i>
                  <i>
                    <Icon name="camera" />
                  </i>
                  <i>
                    <Icon name="share" />
                  </i>
                </footer>
              </div>
            </div>
          </li>
          <li className="help help-always" data-card="">
            <div className="help-copy">
              <h3>
                <span className="nb">24/7</span>
                {" support"}
              </h3>
              <p>Help anytime, day or night.</p>
            </div>
            <div className="help-art" aria-hidden="true">
              <span className="hp-night" />
              <span className="hp-stars" />
              <span className="hp-orbit">
                <i className="hp-sun" />
                <i className="hp-moon" />
              </span>
              <span className="hp-time">
                <b>
                  9:41
                  <small>
                    <i className="am">AM</i>
                    <i className="pm">PM</i>
                  </small>
                </b>
              </span>
              <div className="hp-line">
                <i>
                  <Icon name="headset" />
                </i>
                <span>
                  <b>24/7 support</b>
                  <small>Day or night</small>
                </span>
                <em />
              </div>
            </div>
          </li>
        </ul>
        <div className="reason">
          <h3>Questions anytime?</h3>
          <p>
            <span className="with-rep">
              {"Reply to "}
              <span data-rep="">Your rep</span>
              , your Trial Experience Rep, who’s with you through your first week.
            </span>
            <span className="no-rep">Reply to your Trial Experience Rep, who’s with you through your first week.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
