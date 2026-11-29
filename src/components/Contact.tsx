import { contactLinks } from "@/content/site";
import { Reveal } from "./Reveal";

/**
 * The Contact page: one row per way to get in touch. The whole row is the link
 * and shows the address it leads to.
 */
export function Contact() {
  return (
    <main
      aria-labelledby="contact-title"
      className="flex flex-1 flex-col justify-center py-[clamp(40px,8vh,96px)]"
    >
      <Reveal inView className="mb-[clamp(20px,4vh,40px)]">
        <h1 id="contact-title" className="m-0 font-mono text-xs font-normal text-muted">
          Contact
        </h1>
      </Reveal>

      <ul className="m-0 list-none border-t border-line p-0">
        {contactLinks.map(({ label, href, text }, i) => (
          <li key={label} className="border-b border-line">
            <Reveal inView delay={0.08 * i}>
              <a
                href={href}
                // A mail link opens the mail app, so it stays in this tab.
                {...(href.startsWith("mailto:")
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="group grid grid-cols-12 items-baseline gap-x-5 gap-y-1 py-[clamp(20px,3.6vh,32px)] text-ink no-underline"
              >
                <span className="col-span-full font-mono text-[11px] text-muted min-[701px]:col-[1/3]">
                  {label}
                </span>
                <span className="col-[1/12] font-display text-[clamp(18px,2.6vw,32px)] font-bold tracking-[-0.02em] transition-colors duration-200 [overflow-wrap:anywhere] group-hover:text-accent group-focus-visible:text-accent min-[701px]:col-[3/12]">
                  {text}
                </span>
                <span
                  aria-hidden="true"
                  className="col-[12/13] justify-self-end font-mono text-[12px] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
                >
                  ↗
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </main>
  );
}
