import {
    useRef
} from "react";

import {
    Link
} from "react-router-dom";

import {
    motion,
    useScroll,
    useTransform
} from "framer-motion";

import Header
    from "../components/Header";

import HomeProcess
    from "../components/home/HomeProcess";

import HomeFeatures
    from "../components/home/HomeFeatures";

import Footer
    from "../components/Footer";

import "../styles/home/Home.css";
import "../styles/home/HomeHero.css";
import "../styles/home/HomeFeatured.css";
import "../styles/home/HomeProcess.css";


// =========================================================
// HOME
// =========================================================

function Home() {

    // =====================================================
    // HERO
    // =====================================================

    const heroRef = useRef(null);


    // =====================================================
    // PROGRESO DEL SCROLL DEL HERO
    // =====================================================

    const {
        scrollYProgress
    } = useScroll({
        target: heroRef,
        offset: [
            "start start",
            "end start"
        ]
    });


    // =====================================================
    // HERO — CONTENIDO
    // =====================================================

    const heroContentY = useTransform(
        scrollYProgress,
        [0, 1],
        [0, -110]
    );

    const heroContentOpacity = useTransform(
        scrollYProgress,
        [0, 0.65, 1],
        [1, 0.85, 0]
    );


    // =====================================================
    // HERO — TÍTULO
    // =====================================================

    const titleLeftX = useTransform(
        scrollYProgress,
        [0, 1],
        [0, -190]
    );

    const titleRightX = useTransform(
        scrollYProgress,
        [0, 1],
        [0, 190]
    );

    const titleBottomY = useTransform(
        scrollYProgress,
        [0, 1],
        [0, 100]
    );

    const titleScale = useTransform(
        scrollYProgress,
        [0, 1],
        [1, 0.94]
    );


    // =====================================================
    // HERO — PC
    // =====================================================

    const pcY = useTransform(
        scrollYProgress,
        [0, 1],
        [0, -170]
    );

    const pcScale = useTransform(
        scrollYProgress,
        [0, 1],
        [1, 0.82]
    );

    const pcRotate = useTransform(
        scrollYProgress,
        [0, 1],
        [0, -5]
    );


    // =====================================================
    // HERO — GLOW
    // =====================================================

    const glowScale = useTransform(
        scrollYProgress,
        [0, 1],
        [1, 1.35]
    );

    const glowOpacity = useTransform(
        scrollYProgress,
        [0, 0.7, 1],
        [1, 0.7, 0]
    );


    // =====================================================
    // HERO — ÓRBITAS
    // =====================================================

    const orbitRotate = useTransform(
        scrollYProgress,
        [0, 1],
        [0, 100]
    );

    const orbitScale = useTransform(
        scrollYProgress,
        [0, 1],
        [1, 1.18]
    );


    // =====================================================
    // HERO — COMPONENTES FLOTANTES
    // =====================================================

    const gpuY = useTransform(
        scrollYProgress,
        [0, 1],
        [0, -105]
    );

    const gpuX = useTransform(
        scrollYProgress,
        [0, 1],
        [0, -35]
    );


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="home">

            {/* =================================================
                HEADER
            ================================================= */}

            <Header />


            {/* =================================================
                HERO
            ================================================= */}

            <section
                ref={heroRef}
                className="hero"
            >

                {/* =================================================
                    BACKGROUND
                ================================================= */}

                <div className="hero-background-glow"></div>

                <div className="hero-grid"></div>


                <motion.div
                    className="hero-glow hero-glow-one"
                    style={{
                        scale: glowScale,
                        opacity: glowOpacity
                    }}
                />

                <motion.div
                    className="hero-glow hero-glow-two"
                    style={{
                        scale: glowScale,
                        opacity: glowOpacity
                    }}
                />


                {/* =================================================
                    HERO CONTENT
                ================================================= */}

                <motion.div
                    className="hero-content"
                    style={{
                        y: heroContentY,
                        opacity: heroContentOpacity
                    }}
                >

                    <motion.div
                        className="hero-badge"
                        initial={{
                            opacity: 0,
                            y: 25,
                            scale: 0.9
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1
                        }}
                        transition={{
                            duration: 0.7,
                            ease: [0.16, 1, 0.3, 1]
                        }}
                    >
                        COMPARA. AHORRA. DECIDE.
                    </motion.div>


                    <motion.h1
                        className="hero-title-animated"
                        style={{
                            scale: titleScale
                        }}
                    >

                        <motion.span
                            className="hero-title-line hero-title-white"
                            style={{
                                x: titleLeftX
                            }}
                        >
                            Encuentra
                        </motion.span>

                        <br />

                        <motion.span
                            className="hero-title-line hero-title-white"
                            style={{
                                x: titleRightX
                            }}
                        >
                            el mejor precio
                        </motion.span>

                        <br />

                        <motion.span
                            className="hero-title-line"
                            style={{
                                y: titleBottomY
                            }}
                        >
                            para tu PC
                        </motion.span>

                    </motion.h1>


                    <motion.p
                        initial={{
                            opacity: 0,
                            y: 25
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{
                            duration: 0.7,
                            delay: 0.25,
                            ease: "easeOut"
                        }}
                    >
                        Comparamos precios y disponibilidad
                        de las principales tiendas de tecnología
                        para que encuentres la mejor oferta.
                    </motion.p>


                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 25
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{
                            duration: 0.7,
                            delay: 0.35,
                            ease: "easeOut"
                        }}
                    >

                        <Link
                            to="/builder"
                            className="hero-button"
                        >

                            <span className="hero-button-icon">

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
                                >
                                    <path d="M10 15H4a2 2 0 01-2-2V7a2 2 0 012-2h6" />
                                    <path d="M10 19H5" />
                                    <path d="M14 11h8" />
                                    <path d="M14 7h8" />
                                    <path d="M18 17h.01" />
                                    <path d="M9 19v-4" />

                                    <rect
                                        x="14"
                                        y="3"
                                        width="8"
                                        height="18"
                                        rx="1"
                                    />
                                </svg>

                            </span>

                            <span>
                                Armar mi PC
                            </span>

                            <span className="hero-arrow">

                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={1.5}
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                                    />
                                </svg>

                            </span>

                        </Link>

                    </motion.div>


                    {/* =================================================
                        BENEFITS
                    ================================================= */}

                    <section className="home-benefits">

                        <div className="home-benefits-grid">

                            <motion.div
                                className="home-benefit-card"
                                initial={{
                                    opacity: 0,
                                    y: 35
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.45
                                }}
                            >

                                <div className="home-benefit-icon">
                                    🏷️
                                </div>

                                <div className="home-benefit-content">

                                    <h3>
                                        Mejores precios
                                    </h3>

                                    <p>
                                        Ahorra en cada compra
                                    </p>

                                </div>

                            </motion.div>


                            <motion.div
                                className="home-benefit-card"
                                initial={{
                                    opacity: 0,
                                    y: 35
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.55
                                }}
                            >

                                <div className="home-benefit-icon">
                                    🛡️
                                </div>

                                <div className="home-benefit-content">

                                    <h3>
                                        Tiendas confiables
                                    </h3>

                                    <p>
                                        Información actualizada
                                    </p>

                                </div>

                            </motion.div>


                            <motion.div
                                className="home-benefit-card"
                                initial={{
                                    opacity: 0,
                                    y: 35
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.65
                                }}
                            >

                                <div className="home-benefit-icon">
                                    ⚡
                                </div>

                                <div className="home-benefit-content">

                                    <h3>
                                        Decisiones rápidas
                                    </h3>

                                    <p>
                                        Todo en un solo lugar
                                    </p>

                                </div>

                            </motion.div>

                        </div>

                    </section>

                </motion.div>


                {/* =================================================
                    HERO VISUAL
                ================================================= */}

                <div className="hero-visual">

                    <motion.div
                        className="pc-glow"
                        style={{
                            scale: glowScale,
                            opacity: glowOpacity
                        }}
                    />

                    <motion.div
                        className="orbit orbit-1"
                        style={{
                            rotate: orbitRotate,
                            scale: orbitScale
                        }}
                    />

                    <motion.div
                        className="orbit orbit-2"
                        style={{
                            rotate: orbitRotate,
                            scale: orbitScale
                        }}
                    />

                    <motion.div
                        className="orbit orbit-3"
                        style={{
                            rotate: orbitRotate,
                            scale: orbitScale
                        }}
                    />


                    <motion.div
                        className="pc-container"
                        initial={{
                            opacity: 0
                        }}
                        animate={{
                            opacity: 1
                        }}
                        transition={{
                            duration: 0.9,
                            delay: 0.15,
                            ease: [0.22, 1, 0.36, 1]
                        }}
                        style={{
                            y: pcY,
                            scale: pcScale,
                            rotate: pcRotate
                        }}
                    >

                        <img
                            src="/images/hero-pc-1.webp"
                            alt="PC gaming"
                            className="hero-pc"
                            draggable="false"
                            loading="eager"
                            decoding="async"
                            fetchPriority="high"
                        />

                    </motion.div>


                    <motion.div
                        className="floating-tech tech-gpu"
                        style={{
                            y: gpuY,
                            x: gpuX
                        }}
                    >
                        <span className="tech-dot"></span>
                        <span>GPU</span>
                    </motion.div>


                    <motion.div
                        className="floating-tech tech-cpu"
                        style={{
                            y: gpuY,
                            x: gpuX
                        }}
                    >
                        <span className="tech-dot"></span>
                        <span>CPU</span>
                    </motion.div>


                    <motion.div
                        className="floating-tech tech-ssd"
                        style={{
                            y: gpuY,
                            x: gpuX
                        }}
                    >
                        <span className="tech-dot"></span>
                        <span>SSD</span>
                    </motion.div>


                    <motion.div
                        className="floating-tech tech-ram"
                        style={{
                            y: gpuY,
                            x: gpuX
                        }}
                    >
                        <span className="tech-dot"></span>
                        <span>RAM</span>
                    </motion.div>


                    <motion.div
                        className="floating-tech tech-cooler"
                        style={{
                            y: gpuY,
                            x: gpuX
                        }}
                    >
                        <span className="tech-dot"></span>
                        <span>COOLER</span>
                    </motion.div>


                    <motion.div
                        className="floating-tech tech-psu"
                        style={{
                            y: gpuY,
                            x: gpuX
                        }}
                    >
                        <span className="tech-dot"></span>
                        <span>PSU</span>
                    </motion.div>


                    <span className="particle particle-1"></span>
                    <span className="particle particle-2"></span>
                    <span className="particle particle-3"></span>
                    <span className="particle particle-4"></span>
                    <span className="particle particle-5"></span>

                </div>


                {/* =================================================
                    SCROLL INDICATOR
                ================================================= */}

                <motion.div
                    className="hero-scroll-indicator"
                    initial={{
                        opacity: 0,
                        y: 12
                    }}
                    animate={{
                        opacity: 1,
                        y: 0
                    }}
                    transition={{
                        duration: 0.7,
                        delay: 1.15,
                        ease: [0.22, 1, 0.36, 1]
                    }}
                >

                    <div className="hero-scroll-mouse">

                        <motion.span
                            className="hero-scroll-wheel"
                            animate={{
                                y: [0, 7, 0],
                                opacity: [0.35, 1, 0.35]
                            }}
                            transition={{
                                duration: 1.7,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />

                    </div>

                    <span className="hero-scroll-text">
                        Desliza para explorar
                    </span>

                    <motion.span
                        className="hero-scroll-arrow"
                        animate={{
                            y: [0, 4, 0],
                            opacity: [0.45, 1, 0.45]
                        }}
                        transition={{
                            duration: 1.7,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        ↓
                    </motion.span>

                </motion.div>

            </section>


            {/* =================================================
                FUNCIONES PRINCIPALES
            ================================================= */}

            <HomeFeatures />


            {/* =================================================
                PROCESO
            ================================================= */}

            <HomeProcess />


            {/* =================================================
                FOOTER
            ================================================= */}

            <Footer />

        </div>
    );
}

export default Home;