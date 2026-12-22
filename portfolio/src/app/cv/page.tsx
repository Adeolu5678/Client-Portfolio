import Link from "next/link";
import {
  personal,
  education,
  experience,
  publications,
  peerReview,
  awards,
  memberships,
  professionalCerts,
  referees,
} from "@/data/cv";
import styles from "./cv.module.css";

export const metadata = {
  title: `Curriculum Vitae — Dr. ${personal.name}`,
  description: `Academic Curriculum Vitae and downloadable A4 PDF for Dr. ${personal.name}.`,
};

export default function CvPage() {
  const pdfHref = personal.cvPdfUrl || "/Dr Mary Abiola Adeoye Academic CV.pdf";

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        {/* Top bar */}
        <div className={styles.topBar}>
          <Link href="/" className={styles.backLink}>
            ← Back to Portfolio
          </Link>
          <div className={styles.actions}>
            <a
              href={pdfHref}
              download="Dr Mary Abiola Adeoye Academic CV.pdf"
              className={styles.downloadBtn}
            >
              Download CV (PDF)
            </a>
            <a
              href={pdfHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.openBtn}
            >
              Print / Open PDF ↗
            </a>
          </div>
        </div>

        {/* Custom Inline CV Sheet — Dark Editorial Theme matching / */}
        <article className={styles.sheet}>
          <header className={styles.header}>
            <div className={styles.headerLeft}>
              <p className={styles.eyebrow}>Curriculum Vitae</p>
              <h1 className={styles.name}>Dr. {personal.name}</h1>
              <p className={styles.designation}>{personal.designation}</p>
              <p className={styles.roleLine}>
                Adjunct Lecturer, Freedom University &amp; Theological Seminary (FUTS)
              </p>
              <p className={styles.roleLine}>
                {personal.role}, {personal.organisation}
              </p>
            </div>
            <div className={styles.headerRight}>
              <p className={styles.contactItem}>{personal.address}</p>
              <p className={styles.contactItem}>
                <span className={styles.label}>Tel:</span>{" "}
                {personal.phone.join(" · ")}
              </p>
              <p className={styles.contactItem}>
                <span className={styles.label}>Email:</span>{" "}
                <a href={`mailto:${personal.email}`}>{personal.email}</a>
              </p>
              <p className={styles.contactItem}>
                <span className={styles.label}>ORCID:</span>{" "}
                <a
                  href={`https://orcid.org/${personal.orcid}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {personal.orcid}
                </a>
              </p>
              <p className={styles.contactItem}>
                <span className={styles.label}>Portfolio:</span>{" "}
                <a
                  href="https://adeoye.nuelbuilds.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://adeoye.nuelbuilds.dev
                </a>
              </p>
            </div>
          </header>

          {/* Research Interests */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Research Interests</h2>
            <p className={styles.bodyText}>{personal.researchInterest}</p>
          </section>

          {/* Education */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Education</h2>
            <div className={styles.timeline}>
              {education.map((edu, i) => (
                <div key={i} className={styles.timelineItem}>
                  <span className={styles.date}>{edu.period}</span>
                  <div>
                    <h3 className={styles.itemTitle}>{edu.degree}</h3>
                    <p className={styles.itemSub}>
                      {edu.institution}
                      {edu.affiliation ? ` (${edu.affiliation})` : ""} —{" "}
                      {edu.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              Academic Appointments &amp; Experience
            </h2>
            <div className={styles.timeline}>
              {experience.map((exp, i) => (
                <div key={i} className={styles.timelineItem}>
                  <span className={styles.date}>{exp.period}</span>
                  <div>
                    <h3 className={styles.itemTitle}>{exp.role}</h3>
                    <p className={styles.itemSub}>
                      {exp.division ? `${exp.division}, ` : ""}
                      {exp.organisation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Publications */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              Journal Articles ({publications.journals.length})
            </h2>
            <ol className={styles.pubList}>
              {publications.journals.map((j, i) => (
                <li key={i} className={styles.pubItem}>
                  {j.authors} ({j.year}). {j.title}. <em>{j.journal}</em>
                  {j.details ? `, ${j.details}` : ""}.
                  {j.doi && (
                    <>
                      {" "}
                      <a
                        href={j.doi}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.doiLink}
                      >
                        {j.doi}
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              Books &amp; Chapters ({publications.books.length + publications.coAuthored.length + publications.chapters.length})
            </h2>
            <ol className={styles.pubList}>
              {publications.chapters.map((c, i) => (
                <li key={`ch-${i}`} className={styles.pubItem}>
                  {c.author} ({c.year}). {c.title}. In <em>{c.book}</em>
                  {c.editor ? ` (${c.editor})` : ""}. {c.publisher}.
                </li>
              ))}
              {publications.books.map((b, i) => (
                <li key={`b-${i}`} className={styles.pubItem}>
                  {b.author} ({b.year}). <em>{b.title}</em>. {b.location}:{" "}
                  {b.publisher}.
                </li>
              ))}
              {publications.coAuthored.map((b, i) => (
                <li key={`cb-${i}`} className={styles.pubItem}>
                  {b.authors} ({b.year}). <em>{b.title}</em>. {b.location}:{" "}
                  {b.publisher}.
                </li>
              ))}
            </ol>
          </section>

          {/* Theses */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              Theses &amp; Dissertations ({publications.theses.length})
            </h2>
            <ol className={styles.pubList}>
              {publications.theses.map((t, i) => (
                <li key={i} className={styles.pubItem}>
                  {t.author} ({t.year}). <em>{t.title}</em>. {t.type},{" "}
                  {t.institution}.
                </li>
              ))}
            </ol>
          </section>

          {/* Service & Memberships */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              Peer Review, Memberships &amp; Honours
            </h2>
            <p className={styles.bodyText}>
              Peer reviewer for {peerReview.length} manuscripts across academic
              journals and edited volumes.
            </p>
            <ul className={styles.bulletList}>
              {memberships.map((m, i) => (
                <li key={`m-${i}`}>{m}</li>
              ))}
              {awards.map((a, i) => (
                <li key={`a-${i}`}>
                  {a.title} — {a.body} ({a.year})
                </li>
              ))}
              {professionalCerts.map((c, i) => (
                <li key={`c-${i}`}>
                  {c.title} ({c.year})
                </li>
              ))}
            </ul>
          </section>

          {/* Referees */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Academic Referees</h2>
            <div className={styles.refGrid}>
              {referees.map((r, i) => (
                <div key={i} className={styles.refCard}>
                  <p className={styles.refName}>{r.name}</p>
                  <p className={styles.refMeta}>{r.title}</p>
                  <p className={styles.refMeta}>{r.organisation}</p>
                  <a href={`mailto:${r.email}`} className={styles.refEmail}>
                    {r.email}
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Download CTA — matching nuelbuilds.dev */}
          <div className={styles.bottomCta}>
            <a
              href={pdfHref}
              download="Dr Mary Abiola Adeoye Academic CV.pdf"
              className={styles.downloadBtn}
            >
              Download Full Academic CV (PDF)
            </a>
          </div>
        </article>
      </div>
    </main>
  );
}
