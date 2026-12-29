import { links, photos } from '../links';
import logoWhite from '../assets/highlevel-white.svg';
import { Icon } from './Icon';

export function Hero() {
  return (
    <section className="hero hero-bdr" data-hero="" data-dark="" data-title-rep={"{rep} set up your HighLevel trial"} data-plans={links.plans} data-photos={JSON.stringify(photos)} data-up="">
      <div className="wrap hero-split">
        <div>
          <h1>
            <span className="hl-line">Welcome back.</span>
            {" "}
            <span className="hl-line">
              <span className="with-rep">
                {"This time, "}
                <span data-rep="">Your rep</span>
                {" and our team build it with you."}
              </span>
              <span className="no-rep">This time, your rep and our team build it with you.</span>
            </span>
          </h1>
          <p className="sub">
            <span className="with-rep">
              {"This is the trial you just talked through with "}
              <span data-rep="">Your rep</span>
              , your Trial Experience Rep and main point of contact.
            </span>
            <span className="no-rep">This is the trial you just talked through. Your Trial Experience Rep is your main point of contact.</span>
          </p>
        </div>
        <div className="offer" data-card="" data-once="">
          <p className="offer-was">
            <s>
              <span className="nb">14-day trial</span>
            </s>
          </p>
          <p className="offer-now">
            <b className="stamp">
              <span className="nb">30-day trial</span>
            </b>
          </p>
          <a className="btn" href={links.plans || '#'} data-missing={links.plans ? undefined : 'plan selection link'}>
            <span>Start my 30-day trial</span>
            <svg className="icon i-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path className="shaft" d="M3 8h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="m8.5 4.2 3.8 3.8-3.8 3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <p className="under">
            {"Next, choose Starter, Unlimited or Founder. Card required. No plan charge until "}
            <span className="nb">day 31</span>
            . Cancel inside the platform anytime.
          </p>
        </div>
      </div>
      <div className="wrap bdr-stage">
        <button className="pause" type="button" data-pause="" aria-label="Pause animation">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path className="p1" d="M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z" />
            <path className="p2" d="M5 2.8v10.4L13 8z" />
          </svg>
        </button>
        <div className="rim" data-builder="" role="img" aria-label="Your rep and you build your first workflow in HighLevel together, adding one action each, then you set it live">
          <div className="wf">
            <aside className="wf-menu">
              <span className="hl-mark ">
                <img src={logoWhite} alt="" />
              </span>
              <span>
                <Icon name="rocket" />
                Launchpad
              </span>
              <span>
                <Icon name="gauge" />
                Dashboard
              </span>
              <span>
                <Icon name="chat" />
                Conversations
              </span>
              <span>
                <Icon name="calendar" />
                Calendars
              </span>
              <span>
                <Icon name="users" />
                Contacts
              </span>
              <span>
                <Icon name="target" />
                Opportunities
              </span>
              <span>
                <Icon name="card" />
                Payments
              </span>
              <span className="on">
                <Icon name="bolt" />
                Automation
              </span>
              <span>
                <Icon name="layout" />
                Sites
              </span>
            </aside>
            <div className="wf-main">
              <header className="wf-top">
                <b>Your first workflow</b>
                <span className="u-tabs">
                  <span className="on">Builder</span>
                  <span>Settings</span>
                  <span>Enrollment history</span>
                </span>
                <span className="stack">
                  <span className="av av-rep " data-rep-photo="">
                    <svg className="person" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                      <circle cx="50" cy="39" r="17" />
                      <path d="M14 104c0-23 15-38 36-38s36 15 36 38z" />
                    </svg>
                  </span>
                  <span className="av av-you ">You</span>
                </span>
                <span className="wf-pub" data-publish="">
                  <em>Draft</em>
                  <i />
                  <em>Live</em>
                </span>
              </header>
              <div className="wf-canvas">
                <div className="wf-slot s-form">
                  <div className="wf-node n-form is-in">
                    <i>
                      <Icon name="form" />
                    </i>
                    <span>
                      <b>Form submitted</b>
                      <small>Trigger</small>
                    </span>
                  </div>
                </div>
                <i className="ln ln-sms is-in" data-line="sms" />
                <i className="ln ln-email is-in" data-line="email" />
                <div className="wf-slot s-sms" data-slot="sms">
                  <div className="wf-node n-sms is-in" data-node="sms">
                    <i>
                      <Icon name="text" />
                    </i>
                    <span>
                      <b>Send SMS</b>
                      <small>Action</small>
                    </span>
                    <span className="av av-rep " data-rep-photo="">
                      <svg className="person" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                        <circle cx="50" cy="39" r="17" />
                        <path d="M14 104c0-23 15-38 36-38s36 15 36 38z" />
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="wf-slot s-email" data-slot="email">
                  <div className="wf-node n-email is-in" data-node="email">
                    <i>
                      <Icon name="mail" />
                    </i>
                    <span>
                      <b>Send email</b>
                      <small>Action</small>
                    </span>
                    <span className="av av-you ">You</span>
                  </div>
                </div>
                <i className="ln ln-wait is-in" data-line="wait" />
                <div className="wf-slot s-wait" data-slot="wait">
                  <div className="wf-node n-wait is-in" data-node="wait">
                    <i>
                      <Icon name="hourglass" />
                    </i>
                    <span>
                      <b>Wait for reply</b>
                      <small>Action</small>
                    </span>
                    <span className="av av-rep " data-rep-photo="">
                      <svg className="person" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                        <circle cx="50" cy="39" r="17" />
                        <path d="M14 104c0-23 15-38 36-38s36 15 36 38z" />
                      </svg>
                    </span>
                  </div>
                </div>
                <i className="ln ln-opp is-in" data-line="opp" />
                <div className="wf-slot s-opp" data-slot="opp">
                  <div className="wf-node n-opp is-in" data-node="opp">
                    <i>
                      <Icon name="target" />
                    </i>
                    <span>
                      <b>Create opportunity</b>
                      <small>Action</small>
                    </span>
                    <span className="av av-you ">You</span>
                  </div>
                </div>
              </div>
              <aside className="wf-pal">
                <b>Actions</b>
                <span data-pick="sms">
                  <i>
                    <Icon name="text" />
                  </i>
                  Send SMS
                </span>
                <span data-pick="email">
                  <i>
                    <Icon name="mail" />
                  </i>
                  Send email
                </span>
                <span data-pick="wait">
                  <i>
                    <Icon name="hourglass" />
                  </i>
                  Wait for reply
                </span>
                <span data-pick="opp">
                  <i>
                    <Icon name="target" />
                  </i>
                  Create opportunity
                </span>
                <span data-pick="tag">
                  <i>
                    <Icon name="tag" />
                  </i>
                  Add contact tag
                </span>
                <span data-pick="split">
                  <i>
                    <Icon name="branch" />
                  </i>
                  If / Else
                </span>
                <span data-pick="bell">
                  <i>
                    <Icon name="bell" />
                  </i>
                  Internal notification
                </span>
              </aside>
            </div>
            <span className="pointer c-rep" data-cursor="rep">
              <i>
                <svg className="hand" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 2.800 20.200 10 13 12.600 9.800 19.800z" fill="currentColor" stroke="#fff" strokeWidth="1.600" strokeLinejoin="round" />
                </svg>
                <b className="flag">
                  <span data-rep="">Your rep</span>
                </b>
                <span className="wf-ghost" data-ghost="" />
              </i>
            </span>
            <span className="pointer c-you" data-cursor="you">
              <i>
                <svg className="hand" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 2.800 20.200 10 13 12.600 9.800 19.800z" fill="currentColor" stroke="#fff" strokeWidth="1.600" strokeLinejoin="round" />
                </svg>
                <b className="flag">You</b>
                <span className="wf-ghost" data-ghost="" />
              </i>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
