import { CopyEmail } from "@/components/CopyEmail";
import { work } from "@/data/work";
import { experience } from "@/data/experience";
import { disciplines } from "@/data/disciplines";
import { CraftButton, CraftButtonIcon, CraftButtonLabel } from "@/components/ui/craft-button";
import { ArrowUpRightIcon } from "lucide-react";

export default function Home() {
  return (
    <main id="top">
      <nav>
        <a href="#top">Umair Jamil</a>
        <div>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <h1>Software engineer building AI products from idea to launch.</h1>
      <p className="lead">
        I build mobile apps, backends and AI features end to end. Currently
        working remotely and building my own tools & startups.
      </p>

      <CraftButton asChild>
        <a className="!text-primary-foreground mt-6 mb-10" href="#contact">
          <CraftButtonLabel>Hire me</CraftButtonLabel>
          <CraftButtonIcon>
            <ArrowUpRightIcon className="size-3 stroke-2 transition-transform duration-500 group-hover/button:rotate-45" />
          </CraftButtonIcon>
        </a>
      </CraftButton>

      <section id="work">
        <h2>Projects</h2>

        {work.map((item) => {
          const content = (
            <>
              <div>
                <b>{item.title}</b>
                <span>{item.description}</span>
              </div>
              <div
                className={item.href ? "link-icon" : "link-icon disabled"}
                aria-hidden="true"
              >
                <ArrowIcon />
              </div>
            </>
          );

          return item.href ? (
            <a
              className="row project-link"
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {content}
            </a>
          ) : (
            <div className="row" key={item.title}>
              {content}
            </div>
          );
        })}
      </section>

      <section id="experience">
        <h2>Experience</h2>

        <div className="experience">
          {experience.map((item) => (
            <div
              className={`exp-item${item.status === "Current" ? " current" : ""}`}
              key={item.company}
            >
              <div className="exp-head">
                <b>
                  {item.href ? (
                    <a
                      className="company-link"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.company}
                    </a>
                  ) : (
                    item.company
                  )}
                </b>
                <span className="exp-status">{item.status}</span>
              </div>
              <span className="exp-desc">
                {item.role} — {item.description}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="disciplines">
        <h2>Disciplines</h2>

        <div className="disciplines">
          {disciplines.map((item) => (
            <div className="discipline" key={item.name}>
              <b>{item.name}</b>
              <span>{item.description}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <div className="contact-body">
          <p className="contact-note">
            Available for select partnerships, product builds, growth
            consulting, and operational leadership.
          </p>
          <CopyEmail email="umairjamil348@gmail.com" />
        </div>
      </section>

      <footer>© 2026 Umair</footer>
    </main>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}
