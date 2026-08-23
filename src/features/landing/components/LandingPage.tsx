import { Link } from "react-router-dom";
import { Button } from "../../../shared/ui/Button";
import { Card } from "../../../shared/ui/Card";
import { Reveal } from "../../../shared/ui/Reveal";
import { ThreatGlobe } from "./ThreatGlobe";
import styles from "./LandingPage.module.css";

const STATS = [
  { value: "12", label: "Módulos de evaluación" },
  { value: "0–100", label: "Rango de CyberScore" },
  { value: "5", label: "Categorías críticas cubiertas" },
  { value: "100%", label: "Pensado para PYMEs" },
];

const FEATURES = [
  { index: "01", title: "CyberScore 0–100", description: "Un puntaje claro que resume tu postura de seguridad, sin jerga técnica." },
  { index: "02", title: "Análisis de dependencias", description: "Detectá paquetes npm comprometidos antes de que sean un problema." },
  { index: "03", title: "Evaluación de sitio web", description: "Verificá HTTPS y configuración básica de tu presencia online." },
  { index: "04", title: "Seguridad de APIs", description: "Identificá endpoints sin autenticación o sin límite de solicitudes." },
  { index: "05", title: "Usuarios y MFA", description: "Controlá roles y adopción de autenticación multifactor en tu equipo." },
  { index: "06", title: "Checklist de backups", description: "Buenas prácticas de respaldo, verificadas paso a paso." },
  { index: "07", title: "Gestión de vulnerabilidades", description: "Priorizá y seguí el estado de cada hallazgo hasta resolverlo." },
  { index: "08", title: "Asistente de seguridad", description: "Explicaciones en lenguaje simple, sin necesitar un experto en el equipo." },
];

const WHY = [
  { title: "Pensado para PYMEs", description: "Sin la complejidad ni el costo de una herramienta empresarial." },
  { title: "Prioridad clara", description: "Sabés qué resolver primero, no una lista interminable de alertas." },
  { title: "Seguridad desde la arquitectura", description: "Construido evitando dependencias de riesgo desde el primer commit." },
  { title: "Lenguaje simple", description: "Resultados explicados para dueños de negocio, no solo para técnicos." },
];

export function LandingPage() {
  return (
    <div className={styles.page}>
      <header className={styles.nav}>
        <div className={styles.brand}>
          Cyber<span>Score</span>
        </div>
        <nav className={styles.navLinks}>
          <a href="#features">Características</a>
          <a href="#why">Por qué elegirnos</a>
        </nav>
        <div className={styles.navActions}>
          <Link to="/login" className={styles.loginLink}>Iniciar sesión</Link>
          <Link to="/login">
            <Button>Comenzar ahora</Button>
          </Link>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroText}>
          <span className={styles.badge}>Ciberseguridad para PYMEs, sin complicaciones</span>
          <h1>Tu negocio tiene una caja fuerte digital. Te mostramos el dial.</h1>
          <p>
            CyberScore PYME evalúa tu seguridad digital, detecta riesgos y te dice exactamente qué hacer primero —
            sin necesitar un especialista en seguridad en el equipo.
          </p>
          <div className={styles.heroActions}>
            <Link to="/login">
              <Button>Comenzar ahora →</Button>
            </Link>
            <a href="#features">
              <Button variant="secondary">Ver cómo funciona</Button>
            </a>
          </div>
          <div className={styles.heroChips}>
            <span>12 módulos de evaluación</span>
            <span>Score en tiempo real</span>
            <span>Cero dependencias de riesgo</span>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <ThreatGlobe />
        </div>
      </section>

      <section className={styles.stats}>
        {STATS.map((s) => (
          <Reveal key={s.label}>
            <div className={styles.statItem}>
              <div className={styles.statValue}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          </Reveal>
        ))}
      </section>

      <section id="features" className={styles.section}>
        <Reveal>
          <h2 className={styles.sectionTitle}>Todo lo que necesitás, en un solo lugar</h2>
          <p className={styles.sectionSubtitle}>Ocho módulos que cubren las áreas donde una PYME es más vulnerable.</p>
        </Reveal>
        <div className={styles.featureGrid}>
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <Card>
                <div className={styles.featureIndex}>{f.index}</div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDescription}>{f.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="why" className={styles.section}>
        <Reveal>
          <h2 className={styles.sectionTitle}>¿Por qué elegirnos?</h2>
        </Reveal>
        <div className={styles.whyGrid}>
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={i * 60}>
              <div className={styles.whyItem}>
                <h3>{w.title}</h3>
                <p>{w.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.ctaBand}>
        <Reveal>
          <h2>Empezá a proteger tu negocio hoy</h2>
          <p>Sin configuraciones complicadas. Sin necesitar un equipo de seguridad propio.</p>
          <Link to="/login">
            <Button>Comenzar ahora →</Button>
          </Link>
        </Reveal>
      </section>

      <footer className={styles.footer}>
        <div className={styles.brand}>
          Cyber<span>Score</span>
        </div>
        <p>Ciberseguridad clara y accionable para pequeñas y medianas empresas.</p>
        <p className={styles.footerMeta}>© 2026 CyberScore PYME</p>
      </footer>
    </div>
  );
}