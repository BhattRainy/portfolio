import { jobs, person, toolkit } from "@/lib/content";
import credits from "@/public/media/credits.json";

export function Experience() {
  return (
    <section className="experience" id="experience" aria-labelledby="exp-title">
      <h2 id="exp-title" className="h-display" data-reveal>Where I&apos;ve worked</h2>
      <div className="exp-cols">
        {jobs.map((j, n) => (
          <article key={j.company} className="job" data-reveal style={{ ["--d" as string]: `${n * 90}ms` }}>
            <h3 className="job-co">{j.company}</h3>
            <p className="job-meta">{j.title}, {j.when}</p>
            <ul>
              {j.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="edu" data-reveal>
        <h3 className="job-co">Education</h3>
        <p>
          Bachelor of Computer Application, Yashwantrao Chavan Maharashtra, 2025.
        </p>
      </div>
    </section>
  );
}

export function Toolkit() {
  return (
    <section className="toolkit" id="toolkit" aria-labelledby="tool-title">
      <div className="menu" data-reveal>
        <h2 id="tool-title" className="h-section menu-title">The toolkit</h2>
        {toolkit.map((g) => (
          <div className="menu-group" key={g.group}>
            <h3 className="menu-group-name">{g.group}</h3>
            <ul>
              {g.items.map((it) => (
                <li key={it.name} className="menu-item">
                  <p className="menu-line">
                    <span className="menu-name">{it.name}</span>
                    <span className="menu-leader" aria-hidden="true" />
                    <span className="menu-value">{it.value}</span>
                  </p>
                  <p className="menu-note">{it.note}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="toolkit-side" data-reveal>
        <figure className="toolkit-pic">
          <img
            className="photo"
            src="/media/desai-ni-pol-ahmedabad-37.jpg"
            width={1920}
            height={2560}
            alt="Iron grilles over a school gate in Desai ni Pol, Ahmedabad"
            loading="lazy"
          />
          <figcaption>Desai ni Pol, Ahmedabad</figcaption>
        </figure>
        <p className="toolkit-quote">
          Manual where judgement matters, automated where repetition does.
        </p>
        <a className="btn btn-light" href={person.cv} download>
          Download the CV
        </a>
      </div>
    </section>
  );
}

type Credit = { title: string; creator: string; license: string; page: string; via: string; media: string };

export function Footer() {
  const list = credits as Credit[];
  return (
    <footer className="footer" aria-labelledby="foot-title">
      <div className="footer-pic">
        <video
          className="photo"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/media/video-of-chharodi-lake-in-morning-poster.jpg"
          width={854}
          height={480}
          aria-hidden="true"
        >
          <source src="/media/video-of-chharodi-lake-in-morning.webm" type="video/webm" />
        </video>
        <p className="footer-cap">Chharodi Lake, Ahmedabad, in the morning</p>
      </div>
      <div className="footer-menu">
        <p className="footer-mark" id="foot-title">Rainy Bhatt</p>
        <nav aria-label="Footer">
          <ul className="footer-links">
            <li><a href="#about">About</a></li>
            <li><a href="#bot">Break the bot</a></li>
            <li><a href="#work">Products tested</a></li>
            <li><a href="#practice">How I test</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <div className="footer-blocks">
          <div>
            <p><a href={`mailto:${person.email}`}>{person.email}</a></p>
            <p><a href={person.phoneHref}>{person.phone}</a></p>
          </div>
          <div>
            <p><a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
            <p><a href={person.cv} download>CV, PDF</a></p>
          </div>
        </div>
        <div className="footer-legal">
          <p>© 2026 Rainy Bhatt. Ahmedabad.</p>
          <p className="credits">
            Pictures:{" "}
            {list.map((c, n) => (
              <span key={c.page}>
                <a href={c.page} target="_blank" rel="noreferrer">{c.title}</a> by {c.creator}, {c.license}, via {c.via}
                {n < list.length - 1 ? "; " : "."}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
