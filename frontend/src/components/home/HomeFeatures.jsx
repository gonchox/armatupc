import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import "../../styles/home/HomeFeatures.css";

const features = [
    {
        number: "01",
        title: "Arma tu PC",
        description:
            "Construye tu PC paso a paso y elige componentes compatibles con tu configuración.",
        action: "Comenzar",
        link: "/builder",
        icon: "cube",
        visual: "pc"
    },
    {
        number: "02",
        title: "Compara precios",
        description:
            "Compara precios y ofertas de diferentes tiendas antes de elegir tus componentes.",
        action: "Ver componentes",
        link: "/productos",
        icon: "tag",
        visual: "prices"
    },
    {
        number: "03",
        title: "Asistente IA",
        description:
            "Recibe recomendaciones inteligentes para encontrar los componentes ideales para ti.",
        action: "Probar asistente",
        link: "#",
        icon: "spark",
        visual: "ai"
    },
    {
        number: "04",
        title: "Comprueba compatibilidad",
        description:
            "Verifica que los componentes de tu PC funcionen correctamente entre sí.",
        action: "Comprobar",
        link: "/builder",
        icon: "shield",
        visual: "compatibility"
    }
];

function FeatureIcon({ type }) {
    if (type === "cube") {
        return (
            <svg viewBox="0 0 24 24" fill="none">
                <path
                    d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                />
                <path
                    d="M4.5 7.5L12 12L19.5 7.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                />
                <path
                    d="M12 12V21"
                    stroke="currentColor"
                    strokeWidth="1.8"
                />
            </svg>
        );
    }

    if (type === "tag") {
        return (
            <svg viewBox="0 0 24 24" fill="none">
                <path
                    d="M4 11.5V6.5C4 5.67 4.67 5 5.5 5H10.5L20 14.5L14.5 20L5 10.5C4.36 9.86 4 9.01 4 8.12V11.5Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                />
                <circle
                    cx="8.2"
                    cy="8.2"
                    r="1.2"
                    fill="currentColor"
                />
            </svg>
        );
    }

    if (type === "spark") {
        return (
            <svg viewBox="0 0 24 24" fill="none">
                <path
                    d="M12 3L13.7 8.3L19 10L13.7 11.7L12 17L10.3 11.7L5 10L10.3 8.3L12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                />
                <path
                    d="M19 15L19.8 17.2L22 18L19.8 18.8L19 21L18.2 18.8L16 18L18.2 17.2L19 15Z"
                    fill="currentColor"
                />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 24 24" fill="none">
            <path
                d="M12 3L19 6V11.5C19 16.1 16.05 19.45 12 21C7.95 19.45 5 16.1 5 11.5V6L12 3Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
            <path
                d="M8.5 12L10.8 14.3L15.7 9.4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function FeatureVisual({ type }) {

    /* =========================================================
       CARD 1 — PC
    ========================================================= */

    if (type === "pc") {
        return (
            <div className="feature-visual feature-visual-pc">
                <img
                    src="/images/pcFeature.webp"
                    alt=""
                />
            </div>
        );
    }


    /* =========================================================
       CARD 2 — PRECIOS
    ========================================================= */

    if (type === "prices") {
        return (
            <div className="feature-visual feature-visual-prices">

                <div className="store-card store-card-back-left">

                    <span className="store-name">
                        <i />
                        Tienda A
                    </span>

                    <strong>
                        S/ 2,499
                    </strong>

                </div>


                <div className="store-card store-card-main">

                    <span className="store-name">
                        <i />
                        Tienda B
                    </span>

                    <span className="best-price">
                        Mejor precio
                    </span>

                    <strong>
                        S/ 2,299
                    </strong>

                    <div className="cart-icon">
                        🛒
                    </div>

                </div>


                <div className="store-card store-card-back-right">

                    <span className="store-name">
                        <i />
                        Tienda C
                    </span>

                    <strong>
                        S/ 2,599
                    </strong>

                </div>

            </div>
        );
    }


    /* =========================================================
       CARD 3 — ASISTENTE IA
    ========================================================= */

    if (type === "ai") {
        return (
            <div className="feature-visual feature-visual-ai">

                <img
                    src="/images/featureBot.webp"
                    alt=""
                    className="feature-ai-image"
                />

            </div>
        );
    }


    /* =========================================================
       CARD 4 — COMPATIBILIDAD
    ========================================================= */

    if (type === "compatibility") {
        return (
            <div className="feature-visual feature-visual-compatibility">

                <img
                    src="/images/card4.webp"
                    alt=""
                    className="feature-compatibility-image"
                />

            </div>
        );
    }


    return null;
}


function Benefit({ icon, title, description }) {
    return (
        <div className="home-feature-benefit">

            <div className="benefit-icon">
                {icon}
            </div>

            <div className="benefit-content">

                <strong>
                    {title}
                </strong>

                <span>
                    {description}
                </span>

            </div>

        </div>
    );
}


export default function HomeFeatures() {

    return (
        <section className="home-features">

            <div className="home-features-bg-shape shape-one" />
            <div className="home-features-bg-shape shape-two" />

            <div className="home-features-container">


                {/* =================================================
                    HEADER
                ================================================= */}

                <div className="home-features-heading">

                    <div className="home-features-heading-main">

                        <div className="home-features-badge">

                            <span>
                                ✦
                            </span>

                            TU PC. A TU MANERA

                        </div>


                        <h2>

                            Todo lo que necesitas

                            <br />

                            <span>
                                para armar tu PC
                            </span>

                        </h2>


                        <p>
                            Construye tu PC, compara componentes y recibe
                            ayuda inteligente para tomar mejores decisiones.
                        </p>

                    </div>


                    <div className="home-features-note">

                        <span>
                            Tu próxima build
                        </span>

                        <strong>
                            empieza aquí.
                        </strong>

                        <div className="home-features-note-arrow">
                            ↙
                        </div>

                    </div>

                </div>


                {/* =================================================
                    CARDS
                ================================================= */}

                <div className="home-features-grid">

                    {features.map((feature, index) => (

                        <motion.article
                            key={feature.number}
                            className={`home-feature-card home-feature-card-${index + 1}`}

                            initial={{
                                opacity: 0,
                                y: 35
                            }}

                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}

                            viewport={{
                                once: true,
                                amount: 0.15
                            }}

                            transition={{
                                duration: 0.55,
                                delay: index * 0.08,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                        >

                            <div className="home-feature-card-top">

                                <span className="home-feature-number">
                                    {feature.number}
                                </span>


                                <span className="home-feature-icon">

                                    <FeatureIcon
                                        type={feature.icon}
                                    />

                                </span>

                            </div>


                            <div className="home-feature-card-content">

                                <h3>
                                    {feature.title}
                                </h3>


                                <p>
                                    {feature.description}
                                </p>


                                <Link
                                    to={feature.link}
                                    className="home-feature-card-button"
                                >

                                    <span>
                                        {feature.action}
                                    </span>

                                    <span className="button-arrow">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-move-right preview-icon"><path d="M18 8L22 12L18 16" /><path d="M2 12H22" /></svg>
                                    </span>

                                </Link>

                            </div>


                            <FeatureVisual
                                type={feature.visual}
                            />

                        </motion.article>

                    ))}

                </div>


                {/* =================================================
                    BENEFITS BAR
                ================================================= */}

                <div className="home-features-bottom">

                    <div className="home-features-benefits">

                        <Benefit
                            icon={
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-banknote-check preview-icon"
                                >
                                    <path d="M11.748 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.875" />
                                    <path d="m16 19 2 2 4-4" />
                                    <path d="M18 12h.01" />
                                    <path d="M6 12h.01" />
                                    <circle cx="12" cy="12" r="2" />
                                </svg>
                            }
                            title="Mejores precios"
                            description="Encuentra ofertas entre diferentes tiendas."
                        />

                        <Benefit
                            icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-monitor-check preview-icon"><path d="m9 10 2 2 4-4" /><rect width="20" height="14" x="2" y="3" rx="2" /><path d="M12 17v4" /><path d="M8 21h8" /></svg>}
                            title="Compatibilidad"
                            description="Evita problemas antes de comprar."
                        />

                        <Benefit
                            icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-brain preview-icon"><path d="M12 18V5" /><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" /><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5" /><path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" /><path d="M18 18a4 4 0 0 0 2-7.464" /><path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517" /><path d="M6 18a4 4 0 0 1-2-7.464" /><path d="M6.003 5.125a4 4 0 0 0-2.526 5.77" /></svg>}
                            title="Asistencia inteligente"
                            description="Toma decisiones con ayuda de la IA."
                        />

                    </div>


                    <Link
                        to="/builder"
                        className="home-features-main-cta"
                    >

                        <span>
                            Empezar a armar mi PC
                        </span>

                        <span>
                            →
                        </span>

                    </Link>

                </div>

            </div>

        </section>
    );
}