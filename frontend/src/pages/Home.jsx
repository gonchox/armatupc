import {
    useEffect,
    useRef,
    useState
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

import "../styles/home/Home.css";
import "../styles/home/HomeHero.css";
import "../styles/home/HomeCategories.css";
import "../styles/home/HomeFeatured.css";
import "../styles/home/HomeProcess.css";

import HomeProcess
    from "../components/home/HomeProcess";

import Footer
    from "../components/Footer";


// =========================================================
// COMPONENTE — ELEMENTO REVELADO CON SCROLL
// =========================================================

function ScrollReveal({
    children,
    className = "",
    direction = "up",
    delay = 0
}) {

    const elementRef = useRef(null);

    const {
        scrollYProgress
    } = useScroll({
        target: elementRef,
        offset: [
            "start 92%",
            "center 65%"
        ]
    });


    let initialX = 0;
    let initialY = 0;

    if (direction === "left") {
        initialX = -80;
    }

    if (direction === "right") {
        initialX = 80;
    }

    if (direction === "up") {
        initialY = 70;
    }

    if (direction === "down") {
        initialY = -70;
    }


    const x = useTransform(
        scrollYProgress,
        [0, 0.7, 1],
        [
            initialX,
            initialX * 0.12,
            0
        ]
    );


    const y = useTransform(
        scrollYProgress,
        [0, 0.7, 1],
        [
            initialY,
            initialY * 0.12,
            0
        ]
    );


    const opacity = useTransform(
        scrollYProgress,
        [0, 0.35, 0.75, 1],
        [
            0,
            0.45,
            0.85,
            1
        ]
    );


    const scale = useTransform(
        scrollYProgress,
        [0, 0.7, 1],
        [
            0.92,
            0.98,
            1
        ]
    );


    return (
        <motion.div
            ref={elementRef}
            className={className}
            style={{
                x,
                y,
                opacity,
                scale
            }}
        >
            {children}
        </motion.div>
    );
}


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


                    {/* =================================================
                        BADGE
                    ================================================= */}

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


                    {/* =================================================
                        TITLE
                    ================================================= */}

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


                    {/* =================================================
                        DESCRIPTION
                    ================================================= */}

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


                    {/* =================================================
                        ARMAR PC
                    ================================================= */}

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
                                    className="lucide lucide-monitor-pc"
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
                                    className="size-6"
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


                            {/* =================================================
                                MEJORES PRECIOS
                            ================================================= */}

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

                                    <svg
                                        viewBox="0 0 64 64"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >

                                        <path
                                            d="M10 22V12C10 10.9 10.9 10 12 10H38L54 26L32 48L10 26V22Z"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />

                                        <circle
                                            cx="22"
                                            cy="20"
                                            r="4"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                        />

                                    </svg>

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


                            {/* =================================================
                                TIENDAS CONFIABLES
                            ================================================= */}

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

                                    <svg
                                        viewBox="0 0 64 64"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >

                                        <path
                                            d="M32 8L52 16V29C52 42 44 51 32 56C20 51 12 42 12 29V16L32 8Z"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />

                                        <path
                                            d="M22 32L28 38L42 24"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />

                                    </svg>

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


                            {/* =================================================
                                DECISIONES RÁPIDAS
                            ================================================= */}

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

                                <div className="home-benefit-icon home-benefit-icon-lightning">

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
                                        className="lucide lucide-fast-forward"
                                    >

                                        <path d="M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z" />

                                        <path d="M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z" />

                                    </svg>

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


                    {/* =================================================
                        GLOW
                    ================================================= */}

                    <motion.div
                        className="pc-glow"
                        style={{
                            scale: glowScale,
                            opacity: glowOpacity
                        }}
                    />


                    {/* =================================================
                        ÓRBITAS
                    ================================================= */}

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


                    {/* =================================================
                        PC
                    ================================================= */}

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


                    {/* =================================================
                        COMPONENTES FLOTANTES
                    ================================================= */}


                    {/* GPU */}

                    <motion.div

                        className="floating-tech tech-gpu"

                        initial={{
                            opacity: 0,
                            scale: 0.85
                        }}

                        animate={{
                            opacity: 1,
                            scale: 1
                        }}

                        transition={{
                            duration: 0.7,
                            delay: 0.55,
                            ease: [0.22, 1, 0.36, 1]
                        }}

                        style={{
                            y: gpuY,
                            x: gpuX
                        }}

                    >

                        <span className="tech-dot"></span>

                        <span>
                            GPU
                        </span>

                    </motion.div>


                    {/* CPU */}

                    <motion.div
                        className="floating-tech tech-cpu"
                        initial={{
                            opacity: 0,
                            scale: 0.85
                        }}

                        animate={{
                            opacity: 1,
                            scale: 1
                        }}

                        transition={{
                            duration: 0.7,
                            delay: 0.55,
                            ease: [0.22, 1, 0.36, 1]
                        }}

                        style={{
                            y: gpuY,
                            x: gpuX
                        }}
                    >

                        <span className="tech-dot"></span>

                        <span>
                            CPU
                        </span>

                    </motion.div>


                    {/* SSD */}

                    <motion.div
                        className="floating-tech tech-ssd"
                        initial={{
                            opacity: 0,
                            scale: 0.85
                        }}

                        animate={{
                            opacity: 1,
                            scale: 1
                        }}

                        transition={{
                            duration: 0.7,
                            delay: 0.55,
                            ease: [0.22, 1, 0.36, 1]
                        }}

                        style={{
                            y: gpuY,
                            x: gpuX
                        }}
                    >

                        <span className="tech-dot"></span>

                        <span>
                            SSD
                        </span>

                    </motion.div>


                    {/* RAM */}

                    <motion.div
                        className="floating-tech tech-ram"
                        initial={{
                            opacity: 0,
                            scale: 0.85
                        }}

                        animate={{
                            opacity: 1,
                            scale: 1
                        }}

                        transition={{
                            duration: 0.7,
                            delay: 0.55,
                            ease: [0.22, 1, 0.36, 1]
                        }}

                        style={{
                            y: gpuY,
                            x: gpuX
                        }}
                    >

                        <span className="tech-dot"></span>

                        <span>
                            RAM
                        </span>

                    </motion.div>


                    {/* COOLER */}

                    <motion.div
                        className="floating-tech tech-cooler"
                        initial={{
                            opacity: 0,
                            scale: 0.85
                        }}

                        animate={{
                            opacity: 1,
                            scale: 1
                        }}

                        transition={{
                            duration: 0.7,
                            delay: 0.55,
                            ease: [0.22, 1, 0.36, 1]
                        }}

                        style={{
                            y: gpuY,
                            x: gpuX
                        }}
                    >

                        <span className="tech-dot"></span>

                        <span>
                            COOLER
                        </span>

                    </motion.div>


                    {/* PSU */}

                    <motion.div
                        className="floating-tech tech-psu"
                        initial={{
                            opacity: 0,
                            scale: 0.85
                        }}

                        animate={{
                            opacity: 1,
                            scale: 1
                        }}

                        transition={{
                            duration: 0.7,
                            delay: 0.55,
                            ease: [0.22, 1, 0.36, 1]
                        }}

                        style={{
                            y: gpuY,
                            x: gpuX
                        }}
                    >

                        <span className="tech-dot"></span>

                        <span>
                            PSU
                        </span>

                    </motion.div>


                    {/* =================================================
                        PARTICLES
                    ================================================= */}

                    <span className="particle particle-1"></span>

                    <span className="particle particle-2"></span>

                    <span className="particle particle-3"></span>

                    <span className="particle particle-4"></span>

                    <span className="particle particle-5"></span>


                </div>

                {/* =================================================
    SCROLL INDICATOR
================================================= */}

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
                CATEGORÍAS
            ================================================= */}

            <section className="categories">


                {/* =================================================
                    CATEGORIES HEADER
                ================================================= */}

                <ScrollReveal
                    direction="left"
                >

                    <div className="categories-header">

                        <div>

                            <span className="section-label">
                                EXPLORA
                            </span>


                            <h2>
                                ¿Qué estás buscando?
                            </h2>


                            <p>
                                Encuentra componentes para tu PC
                                y compara sus precios en un solo lugar.
                            </p>

                        </div>

                    </div>

                </ScrollReveal>


                {/* =================================================
                    CATEGORY GRID
                ================================================= */}

                <div className="category-grid">


                    {/* =================================================
                        MONITORES
                    ================================================= */}

                    <ScrollReveal
                        direction="up"
                        delay={0}
                    >

                        <div className="category-card">

                            <div className="category-card-top">

                                <div className="category-icon">
                                    🖥️
                                </div>

                                <span className="category-number">
                                    01
                                </span>

                            </div>


                            <div className="category-content">

                                <h3>
                                    Monitores
                                </h3>

                                <p>
                                    Encuentra monitores para gaming,
                                    trabajo y entretenimiento.
                                </p>

                            </div>


                            <div className="category-tech-line"></div>

                        </div>

                    </ScrollReveal>


                    {/* =================================================
                        GPU
                    ================================================= */}

                    <ScrollReveal
                        direction="up"
                        delay={0.1}
                    >

                        <div className="category-card">

                            <div className="category-card-top">

                                <div className="category-icon">
                                    🎮
                                </div>

                                <span className="category-number">
                                    02
                                </span>

                            </div>


                            <div className="category-content">

                                <h3>
                                    Tarjetas gráficas
                                </h3>

                                <p>
                                    Compara GPUs y encuentra
                                    la mejor oferta disponible.
                                </p>

                            </div>


                            <div className="category-tech-line"></div>

                        </div>

                    </ScrollReveal>


                    {/* =================================================
                        PSU
                    ================================================= */}

                    <ScrollReveal
                        direction="up"
                        delay={0.2}
                    >

                        <div className="category-card">

                            <div className="category-card-top">

                                <div className="category-icon">
                                    ⚡
                                </div>

                                <span className="category-number">
                                    03
                                </span>

                            </div>


                            <div className="category-content">

                                <h3>
                                    Fuentes de poder
                                </h3>

                                <p>
                                    Encuentra la fuente adecuada
                                    para tu configuración.
                                </p>

                            </div>


                            <div className="category-tech-line"></div>

                        </div>

                    </ScrollReveal>


                    {/* =================================================
                        STORAGE
                    ================================================= */}

                    <ScrollReveal
                        direction="up"
                        delay={0.3}
                    >

                        <div className="category-card">

                            <div className="category-card-top">

                                <div className="category-icon">
                                    💾
                                </div>

                                <span className="category-number">
                                    04
                                </span>

                            </div>


                            <div className="category-content">

                                <h3>
                                    Almacenamiento
                                </h3>

                                <p>
                                    SSD, NVMe y almacenamiento
                                    para tu PC.
                                </p>

                            </div>


                            <div className="category-tech-line"></div>

                        </div>

                    </ScrollReveal>


                </div>


                {/* =================================================
                    Y MUCHO MÁS
                ================================================= */}

                <ScrollReveal
                    direction="right"
                >

                    <div className="categories-more">

                        <span className="categories-more-label">
                            Y MUCHO MÁS...
                        </span>


                        <p>
                            Descubre todos los componentes que necesitas
                            para construir tu PC.
                        </p>


                        <Link
                            to="/productos"
                            className="categories-more-button"
                        >

                            <span>
                                Ver todos los componentes
                            </span>

                            <span>
                                →
                            </span>

                        </Link>

                    </div>

                </ScrollReveal>


            </section>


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