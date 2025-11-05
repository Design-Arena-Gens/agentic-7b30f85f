import "./globals.css";
import Slideshow from "../components/Slideshow";
import { slides } from "../data/slides";

export default function Page() {
  return (
    <main className="container" aria-label="AI in Medicine Slideshow">
      <header className="header">
        <div className="brand" aria-label="Brand">
          <div className="brand-badge" aria-hidden>AI</div>
          <div>
            <div>AI in Medicine ? Research</div>
            <div className="subtitle">Evidence, applications, risks, regulation</div>
          </div>
        </div>
        <div className="badges">
          <span className="badge">Next.js</span>
          <span className="badge">TypeScript</span>
          <span className="badge">Accessible</span>
        </div>
      </header>

      <Slideshow slides={slides} />
    </main>
  );
}
