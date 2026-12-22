import Link from "next/link";
import { personal } from "@/data/cv";
import styles from "./cv.module.css";

export const metadata = {
  title: `Curriculum Vitae — Dr. ${personal.name}`,
  description: `Embedded Academic CV and downloadable A4 PDF for Dr. ${personal.name}.`,
};

export default function CvPage() {
  const pdfHref = personal.cvPdfUrl || "/Dr Mary Abiola Adeoye Academic CV.pdf";

  return (
    <main className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Link href="/" className={styles.backLink}>
            ← Back to Portfolio
          </Link>
          <h1 className={styles.title}>Curriculum Vitae</h1>
          <p className={styles.subtitle}>
            Dr. {personal.name} · {personal.designation}
          </p>
        </div>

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
            Open in New Tab ↗
          </a>
        </div>
      </div>

      <div className={styles.viewerWrap}>
        <iframe
          src={pdfHref}
          title={`Dr. ${personal.name} Academic CV`}
          className={styles.viewer}
        />
      </div>
    </main>
  );
}
