import Link from "next/link";
import Reveal from "@/components/Reveal";
import { site, skills, tools, timeline, values, interests } from "@/data/site";
import "./a-propos-addition.css";
import { stats, sport, stage, videos } from "@/data/distinctions";

const BRIDGE_WORDS = [
  "Aérobic", "Podiums", "Scène", "Chorégraphie", "Comédie musicale", "Passion",
];

function BridgeTrack() {
  const line = [...BRIDGE_WORDS, ...BRIDGE_WORDS, ...BRIDGE_WORDS];
  return (
    <div className="bridge-track">
      {[0, 1].map((n) => (
        <span className="bridge-half" key={n}>
          {line.map((w, i) => (
            <span className="bridge-word" key={i}>
              {w} <em>✦</em>
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}

export const metadata = {
  title: "À propos",
  description:
    "Qui je suis, mon parcours, mon palmarès sportif et mon expérience sur scène.",
};

export default function AProposPage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="page-hero">
        <div className="container about-hero">
          <Reveal>
            <div className="portrait">
              <img src="/Grece.jpeg" alt={`Portrait de ${site.name} en Grèce`} />
              <span className="portrait-ph">MS</span>
            </div>
          </Reveal>

          <Reveal delay={100} className="about-text">
            <span className="eyebrow">À propos</span>
            <h1
              className="title-xl"
              style={{ fontSize: "clamp(2.3rem, 5vw, 4.2rem)", marginBottom: 28 }}
            >
              Salut, moi c'est <em>{site.name.split(" ")[0]}</em>.
            </h1>
            <p>
              Je suis une étudiante polyvalente en dernière année de BUT MMI à Béziers.
              J'ai grandi au milieu du sport de haut niveau, de la scène et des cours, ce
              qui m'a appris à être rigoureuse, créative et à m'adapter à toutes les
              situations.
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 34 }}>
              <Link href="/contact" className="btn">
                Me contacter <span className="arrow">→</span>
              </Link>
              <Link href="/projets" className="btn ghost">
                Voir mes projets
              </Link>
              {/* ANCRE → Parcours artistique (en bas de page) */}
              <a href="#parcours-artistique" className="btn soft">
                Parcours artistique <span className="arrow">↓</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 1. COMPÉTENCES ============ */}
      <section className="section dark-section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Compétences</span>
            <h2 className="title-lg">
              Ce que je <em>maîtrise</em>
            </h2>
            <div className="chips">
              {skills.map((s) => (
                <span className="chip" key={s}>
                  {s}
                </span>
              ))}
            </div>
            <p style={{ marginTop: 28, color: "rgba(251,245,240,.7)" }}>
              Outils : {tools.join(" · ")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ 2. VALEURS ============ */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Mes valeurs</span>
            <h2 className="title-lg" style={{ marginBottom: 46 }}>
              Ce qui me <em>guide</em>
            </h2>
          </Reveal>
          <div className="values">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="value">
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 3. HORS ÉCRAN ============ */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Hors écran</span>
            <h2 className="title-lg">
              Ce qui m'<em>inspire</em>
            </h2>
            <div className="interests">
              {interests.map((it) => (
                <span key={it}>{it}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 4. MON CHEMIN (PARCOURS) ============ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">Parcours</span>
            <h2 className="title-lg" style={{ marginBottom: 46 }}>
              Mon chemin <em>jusqu'ici</em>
            </h2>
          </Reveal>
          <div className="timeline">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 60}>
                <div className="tl-row">
                  <div className="tl-year">{t.year}</div>
                  <div className="tl-title">
                    <h3>{t.title}</h3>
                    <span>{t.place}</span>
                  </div>
                  <p>{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRANSITION : rubans de scène ===== */}
<div className="bridge" aria-hidden="true">
  <div className="bridge-band bridge-band--blush"><BridgeTrack /></div>
  <div className="bridge-band bridge-band--dark"><BridgeTrack /></div>
</div>

      {/* ============ 5. PARCOURS ARTISTIQUE (cible de l'ancre, fin de page) ============ */}
      <section id="parcours-artistique" className="chapter">
        <div className="container">
          <div className="chapter-intro">
            <Reveal>
              <span className="chapter-kicker">
                <span className="chapter-line" /> Chapitre artistique
              </span>
              <span className="eyebrow">Parcours artistique</span>
              <h2 className="title-xl chapter-title">
                Scène, podiums
                <br />
                &amp; <em>passion</em>.
              </h2>
              <p className="lead" style={{ marginTop: 26 }}>
                Avant les écrans, il y a eu les parquets d'aérobic, les scènes et les
                projecteurs. Voici ce qu'ils m'ont appris, et ce que j'ai remporté.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="arch-wrap">
                <div className="arch arch-scene">
                  <img src="/scene.png" alt={`${site.name} sur scène`} />
                </div>
              </div>
            </Reveal>
          </div>

          <div className="stats-row">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <div className="stat-card">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sport de haut niveau */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="award-head">
            <div>
              <span className="eyebrow">Sport de haut niveau</span>
              <h2 className="title-lg">
                {sport.title} <em>{sport.period}</em>
              </h2>
            </div>
            <p className="lead">
              <strong style={{ color: "var(--ink)" }}>{sport.place}</strong> {sport.text}
            </p>
          </Reveal>

          {sport.groups.map((g) => (
            <div className="medal-group" key={g.title}>
              <Reveal>
                <h3 className="medal-group-title">{g.title}</h3>
              </Reveal>
              <div className="medals">
                {g.medals.map((m, i) => (
                  <Reveal key={m.label} delay={i * 70}>
                    <div className="medal">
                      <span className={`medal-disc tone-${m.tone}`}>{m.count}</span>
                      <h3>{m.label}</h3>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}{videos.length > 0 && (
  <div className="medal-group">
    <Reveal>
      <h3 className="medal-group-title">Revoir mes performances</h3>
    </Reveal>
    <div className="video-pills">
      {videos.map((v, i) => (
        <Reveal key={v.url} delay={i * 60}>
          <a
            href={v.url}
            target="_blank"
            rel="noopener noreferrer"
            className="video-pill"
            aria-label={`${v.label} : voir la vidéo sur YouTube (nouvel onglet)`}
          >
            <span className="video-pill-icon" aria-hidden="true">▶</span>
            {v.label}
            <span className="video-pill-out" aria-hidden="true">↗</span>
          </a>
        </Reveal>
      ))}
    </div>
  </div>)}
        </div>
        

      </section>

      {/* Sur scène */}
      <section className="section dark-section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Sur scène</span>
            <h2 className="title-lg">
              Comédie musicale &amp; <em>chorégraphie</em>
            </h2>
          </Reveal>
          <div className="timeline" style={{ marginTop: 46 }}>
            {stage.map((t, i) => (
              <Reveal key={t.title + i} delay={i * 60}>
                <div className="tl-row">
                  <div className="tl-year">{t.year}</div>
                  <div className="tl-title">
                    <h3>{t.title}</h3>
                    <span>{t.place}</span>
                  </div>
                  <p>{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}