import Link from "next/link";
import Header from "@/components/layout/Header";

export default function DatenschutzPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="section" style={{ paddingTop: "120px", paddingBottom: "80px", minHeight: "80vh" }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <h1 className="sectionTitle">Datenschutzerklärung</h1>
          <div style={{ color: "var(--color-text-secondary)", lineHeight: 1.6, marginTop: "var(--space-6)", display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
            
            <section>
              <h2 style={{ color: "var(--color-text)", fontSize: "1.25rem", marginBottom: "var(--space-2)" }}>1. Verantwortlicher</h2>
              <p>
                Dustin Tramm<br />
                c/o Impressumservice Dein-Impressum<br />
                Stettiner Str. 41<br />
                35410 Hungen<br />
                Deutschland
              </p>
            </section>

            <section>
              <h2 style={{ color: "var(--color-text)", fontSize: "1.25rem", marginBottom: "var(--space-2)" }}>2. Hosting und Server-Logfiles</h2>
              <p>
                Diese Website wird über die netcup GmbH, Emmy-Noether-Straße 10, 76131 Karlsruhe, Deutschland gehostet; mit ihr besteht ein Auftragsverarbeitungsvertrag nach Art. 28 DSGVO. Der Hosting-Provider erhebt automatisch Informationen in sogenannten Server-Logfiles (z.B. IP-Adresse, Browsertyp, Uhrzeit der Anfrage). Dies ist technisch erforderlich, um die Website sicher und zuverlässig bereitzustellen. Die Server stehen in Deutschland; eine Übermittlung in ein Drittland findet nicht statt.
              </p>
              <p style={{ marginTop: "var(--space-2)" }}>
                Die Zugriffs- und Fehlerprotokolle des Webservers werden täglich rotiert und nach höchstens 3 Tagen gelöscht. Eine Besucherstatistik wird nicht erzeugt; die Auswertung der Protokolle ist im Hosting-Panel abgeschaltet.
              </p>
            </section>

            <section>
              <h2 style={{ color: "var(--color-text)", fontSize: "1.25rem", marginBottom: "var(--space-2)" }}>3. Datenerfassung (LocalStorage)</h2>
              <p>
                Diese Website verwendet den lokalen Speicher Ihres Browsers (LocalStorage), um Ihre Darstellungspräferenz (Light Mode / Dark Mode) zu speichern. Diese Daten bleiben lokal auf Ihrem Endgerät und werden nicht an Server übertragen.
              </p>
            </section>

            <section>
              <h2 style={{ color: "var(--color-text)", fontSize: "1.25rem", marginBottom: "var(--space-2)" }}>4. Kontaktformular</h2>
              <p>
                Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten (Name, E-Mail-Adresse, Nachricht) zwecks Bearbeitung der Anfrage bei uns verarbeitet. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
              </p>
              <p style={{ marginTop: "var(--space-2)" }}>
                Das Formular sendet Ihre Eingaben verschlüsselt an ein Skript unter contact.yinside.de. Es läuft auf demselben Webspace bei netcup wie diese Website, nicht bei Drittanbietern. Das Skript leitet Ihre Nachricht sofort als E-Mail an unser Postfach abuse [at] vsgraph.de weiter und speichert sie nicht; verwendet wird sie ausschließlich zur Beantwortung Ihrer Anfrage. Zum Schutz vor Missbrauch zählt das Skript, wie viele Anfragen von einer IP-Adresse kommen. Dafür speichert es die Zeitpunkte der Anfragen unter einer Prüfsumme der Adresse, nicht unter der Adresse selbst. Gezählt werden nur die letzten zehn Minuten. Einträge, die älter als ein Tag sind, werden bei späteren Anfragen nach und nach gelöscht. Für contact.yinside.de schreibt der Webserver ein eigenes Zugriffs- und Fehlerprotokoll mit denselben Verbindungsdaten wie in Abschnitt 2, nicht aber mit dem Inhalt Ihrer Nachricht; es wird nach höchstens 3 Tagen gelöscht.
              </p>
            </section>

          </div>
        </div>
      </main>
      <footer className="footer">
        <div className="container footerInner">
          <p className="footerText">VSGraph · Daten: BfV / BKA · Kein offizielles Angebot der Bundesregierung</p>
          <div className="footerLinks" style={{ display: "flex", justifyContent: "center", gap: "var(--space-4)", marginTop: "var(--space-2)" }}>
            <Link href="/impressum" className="footerText" style={{ textDecoration: "underline" }}>Impressum</Link>
            <Link href="/datenschutz" className="footerText" style={{ textDecoration: "underline" }}>Datenschutz</Link>
            <Link href="/kontakt" className="footerText" style={{ textDecoration: "underline" }}>Kontakt</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
