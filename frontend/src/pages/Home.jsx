import {
    useEffect,
    useState
} from "react";

import {
    Link
} from "react-router-dom";

import Header
    from "../components/Header";

import "../styles/home/Home.css";
import "../styles/home/HomeHero.css";
import "../styles/home/HomeCategories.css";
import "../styles/home/HomeFeatured.css";
import "../styles/home/HomeProcess.css";
import HomeProcess from "../components/home/HomeProcess";

import Footer from "../components/Footer"


function Home() {

    const [
        heroImageLoaded,
        setHeroImageLoaded
    ] = useState(false);


    useEffect(() => {

        const image = new Image();

        image.src = "/images/hero-pc.webp";

    }, []);


    return (

        <div className="home">


            {/* =================================================
                HEADER
            ================================================= */}

            <Header />


            {/* =================================================
                HERO
            ================================================= */}

            <section className="hero">

                {/* BACKGROUND */}

                <div className="hero-background-glow"></div>

                <div className="hero-grid"></div>

                <div className="hero-glow hero-glow-one"></div>

                <div className="hero-glow hero-glow-two"></div>


                {/* =================================================
                    HERO CONTENT
                ================================================= */}

                <div className="hero-content">


                    {/* BADGE */}

                    <div className="hero-badge">



                        COMPARA. AHORRA. DECIDE.

                    </div>


                    {/* TITLE */}

                    <h1>

                        Encuentra

                        <br />

                        el mejor precio

                        <br />

                        <span>
                            para tu PC
                        </span>

                    </h1>


                    {/* DESCRIPTION */}

                    <p>

                        Comparamos precios y disponibilidad
                        de las principales tiendas de tecnología
                        para que encuentres la mejor oferta.

                    </p>


                    {/* =================================================
                        ARMAR PC
                    ================================================= */}

                    <Link
                        to="/builder"
                        className="hero-button"
                    >

                        <span className="hero-button-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-monitor-pc"><path d="M10 15H4a2 2 0 01-2-2V7a2 2 0 012-2h6" /><path d="M10 19H5" /><path d="M14 11h8" /><path d="M14 7h8" /><path d="M18 17h.01" /><path d="M9 19v-4" /><rect x="14" y="3" width="8" height="18" rx="1" /></svg>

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


                    {/* =========================================================
                        BENEFITS / VALUE PROPOSITION
                    ========================================================= */}

                    <section className="home-benefits">

                        <div className="home-benefits-grid">


                            {/* =================================================
                                MEJORES PRECIOS
                            ================================================= */}

                            <div className="home-benefit-card">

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

                            </div>


                            {/* =================================================
                                TIENDAS CONFIABLES
                            ================================================= */}

                            <div className="home-benefit-card">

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

                            </div>


                            {/* =================================================
                                DECISIONES RÁPIDAS
                            ================================================= */}

                            <div className="home-benefit-card">

                                <div className="home-benefit-icon home-benefit-icon-lightning">

                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-fast-forward"><path d="M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z" /><path d="M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z" /></svg>

                                </div>


                                <div className="home-benefit-content">

                                    <h3>
                                        Decisiones rápidas
                                    </h3>

                                    <p>
                                        Todo en un solo lugar
                                    </p>

                                </div>

                            </div>


                        </div>

                    </section>

                </div>


                {/* =================================================
                    HERO VISUAL 3D
                ================================================= */}

                <div className="hero-visual">


                    {/* GLOW */}

                    <div className="pc-glow"></div>


                    {/* =================================================
                        ÓRBITAS
                    ================================================= */}

                    <div className="orbit orbit-1"></div>

                    <div className="orbit orbit-2"></div>

                    <div className="orbit orbit-3"></div>


                    {/* =================================================
                        PC
                    ================================================= */}

                    <div className="pc-container">

                        <img
                            src="/images/hero-pc.webp"
                            alt=""
                            className={`hero-pc ${heroImageLoaded ? "is-loaded" : ""}`}
                            draggable="false"
                            loading="eager"
                            decoding="async"
                            fetchPriority="high"
                            onLoad={() => setHeroImageLoaded(true)}
                        />

                    </div>


                    {/* =================================================
                        COMPONENTES FLOTANTES
                    ================================================= */}

                    {/* GPU */}

                    <div className="floating-tech tech-gpu">

                        <span className="tech-dot"></span>

                        <span>
                            GPU
                        </span>

                    </div>


                    {/* CPU */}

                    <div className="floating-tech tech-cpu">

                        <span className="tech-dot"></span>

                        <span>
                            CPU
                        </span>

                    </div>


                    {/* SSD */}

                    <div className="floating-tech tech-ssd">

                        <span className="tech-dot"></span>

                        <span>
                            SSD
                        </span>

                    </div>


                    {/* RAM */}

                    <div className="floating-tech tech-ram">

                        <span className="tech-dot"></span>

                        <span>
                            RAM
                        </span>

                    </div>


                    {/* COOLER */}

                    <div className="floating-tech tech-cooler">

                        <span className="tech-dot"></span>

                        <span>
                            COOLER
                        </span>

                    </div>


                    {/* PSU */}

                    <div className="floating-tech tech-psu">

                        <span className="tech-dot"></span>

                        <span>
                            PSU
                        </span>

                    </div>


                    {/* =================================================
                        PARTICLES
                    ================================================= */}

                    <span className="particle particle-1"></span>

                    <span className="particle particle-2"></span>

                    <span className="particle particle-3"></span>

                    <span className="particle particle-4"></span>

                    <span className="particle particle-5"></span>


                </div>

            </section>


            {/* =================================================
                CATEGORÍAS
            ================================================= */}

            <section className="categories">


                {/* =================================================
                    CATEGORIES HEADER
                ================================================= */}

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


                {/* =================================================
                    CATEGORY GRID
                ================================================= */}

                <div className="category-grid">


                    {/* =================================================
                        MONITORES
                    ================================================= */}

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


                    {/* =================================================
                        GPU
                    ================================================= */}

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


                    {/* =================================================
                        PSU
                    ================================================= */}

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


                    {/* =================================================
                        STORAGE
                    ================================================= */}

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


                </div>


                {/* =================================================
                    Y MUCHO MÁS
                ================================================= */}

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


            </section>

            <HomeProcess />

            <Footer />

        </div>

    );

}


export default Home;