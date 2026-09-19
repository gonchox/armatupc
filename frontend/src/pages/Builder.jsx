import Header from "../components/Header";

import "../styles/Builder.css";

import {
    motion,
    useScroll,
    useTransform
} from "framer-motion";

import {
    useRef
} from "react";

import {
    useBuildCompatibility
} from "../hooks/useBuildCompatibility";

import {
    mainComponents,
    optionalComponents
} from "../config/builderComponents";

import {
    calculateBuildSummary
} from "../utils/builder/buildCalculations";

import BuilderComponentRow
    from "../components/builder/BuilderComponentRow";

import BuildSummary
    from "../components/builder/BuildSummary";

import {
    useBuilder
} from "../hooks/useBuilder";

import Footer from "../components/Footer";


// =========================================================
// ANIMATION CONFIG
// =========================================================

const sectionViewport = {
    once: true,
    amount: 0.15
};

const rowViewport = {
    once: true,
    amount: 0.12
};


// =========================================================
// SCROLL REVEAL
// =========================================================

function ScrollReveal({
    children,
    className = "",
    delay = 0,
    direction = "up"
}) {

    const directions = {

        up: {
            initial: {
                opacity: 0,
                y: 45,
                scale: 0.98
            },

            animate: {
                opacity: 1,
                y: 0,
                scale: 1
            }
        },

        left: {
            initial: {
                opacity: 0,
                x: -45,
                scale: 0.98
            },

            animate: {
                opacity: 1,
                x: 0,
                scale: 1
            }
        },

        right: {
            initial: {
                opacity: 0,
                x: 45,
                scale: 0.98
            },

            animate: {
                opacity: 1,
                x: 0,
                scale: 1
            }
        }
    };

    const animation =
        directions[direction] || directions.up;

    return (
        <motion.div
            className={className}
            initial={animation.initial}
            whileInView={animation.animate}
            viewport={sectionViewport}
            transition={{
                duration: 0.7,
                delay,
                ease: [0.22, 1, 0.36, 1]
            }}
        >
            {children}
        </motion.div>
    );
}


// =========================================================
// BUILDER
// =========================================================

function Builder() {

    // =====================================================
    // SCROLL
    // =====================================================

    const builderRef = useRef(null);

    const {
        scrollYProgress
    } = useScroll({
        target: builderRef,
        offset: [
            "start start",
            "end end"
        ]
    });


    const titleY = useTransform(
        scrollYProgress,
        [0, 0.18],
        [0, -18]
    );

    const titleScale = useTransform(
        scrollYProgress,
        [0, 0.18],
        [1, 0.97]
    );

    const titleOpacity = useTransform(
        scrollYProgress,
        [0, 0.15],
        [1, 0.92]
    );


    // =====================================================
    // BUILD / ACCIONES
    // =====================================================

    const {
        build,
        handleSelect,
        handleRemove,
        handleClear
    } = useBuilder();


    // =====================================================
    // COMPATIBILIDAD
    // =====================================================

    const {
        compatibility
    } = useBuildCompatibility(build);


    // =====================================================
    // RESUMEN Y CÁLCULOS
    // =====================================================

    const buildSummary =
        calculateBuildSummary(
            build,
            mainComponents,
            optionalComponents
        );

    const {
        mainTotal,
        optionalTotal,
        total,
        selectedMainCount,
        power
    } = buildSummary;


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div
            ref={builderRef}
            className="builder-page"
        >

            {/* =================================================
                HEADER
            ================================================= */}

            <Header />


            <main className="builder-container">


                {/* =================================================
                    CABECERA DEL BUILDER
                ================================================= */}

                <motion.section
                    className="builder-header"
                    style={{
                        y: titleY,
                        scale: titleScale,
                        opacity: titleOpacity
                    }}
                >


                    {/* =================================================
                        CONTENIDO PRINCIPAL
                    ================================================= */}

                    <div className="builder-header-main">


                        {/* =================================================
                            TEXTO
                        ================================================= */}

                        <motion.div
                            className="builder-header-copy"

                            initial={{
                                opacity: 0,
                                x: -30
                            }}

                            animate={{
                                opacity: 1,
                                x: 0
                            }}

                            transition={{
                                duration: 0.7,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                        >

                            <motion.span
                                className="builder-label"

                                initial={{
                                    opacity: 0,
                                    y: 10
                                }}

                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}

                                transition={{
                                    duration: 0.5,
                                    delay: 0.1
                                }}
                            >

                                CONSTRUCTOR DE PC

                            </motion.span>


                            <motion.h1
                                initial={{
                                    opacity: 0,
                                    y: 18
                                }}

                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}

                                transition={{
                                    duration: 0.7,
                                    delay: 0.15,
                                    ease: [0.22, 1, 0.36, 1]
                                }}
                            >

                                Construye tu{" "}

                                <span>
                                    PC
                                </span>

                            </motion.h1>


                            <motion.p
                                initial={{
                                    opacity: 0,
                                    y: 12
                                }}

                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}

                                transition={{
                                    duration: 0.6,
                                    delay: 0.25
                                }}
                            >

                                Selecciona tus componentes y
                                encuentra la mejor combinación
                                de precio y rendimiento.

                            </motion.p>


                            {/* =================================================
                                BENEFICIOS
                            ================================================= */}

                            <div className="builder-benefits">


                                {/* =================================================
                                    BENEFICIO 1
                                ================================================= */}

                                <div className="builder-benefit">

                                    <div className="builder-benefit-icon">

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
                                            <rect
                                                width="8"
                                                height="4"
                                                x="8"
                                                y="2"
                                                rx="1"
                                                ry="1"
                                            />

                                            <path
                                                d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"
                                            />

                                            <path
                                                d="m9 14 2 2 4-4"
                                            />

                                        </svg>

                                    </div>


                                    <div>

                                        <strong>
                                            Compatibilidad verificada
                                        </strong>

                                        <span>
                                            Evitamos errores en tu build
                                        </span>

                                    </div>

                                </div>


                                {/* =================================================
                                    BENEFICIO 2
                                ================================================= */}

                                <div className="builder-benefit">

                                    <div className="builder-benefit-icon">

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

                                            <line
                                                x1="12"
                                                x2="12"
                                                y1="2"
                                                y2="22"
                                            />

                                            <path
                                                d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"
                                            />

                                        </svg>

                                    </div>


                                    <div>

                                        <strong>
                                            Mejores precios
                                        </strong>

                                        <span>
                                            Compara y ahorra
                                        </span>

                                    </div>

                                </div>


                                {/* =================================================
                                    BENEFICIO 3
                                ================================================= */}

                                <div className="builder-benefit">

                                    <div className="builder-benefit-icon">

                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >

                                            <path d="M4 19V9" />

                                            <path d="M10 19V5" />

                                            <path d="M16 19v-8" />

                                            <path d="M22 19H2" />

                                            <path d="M14 7l3-3 3 3" />

                                        </svg>

                                    </div>


                                    <div>

                                        <strong>
                                            Rendimiento optimizado
                                        </strong>

                                        <span>
                                            Para tu uso y presupuesto
                                        </span>

                                    </div>

                                </div>


                            </div>

                        </motion.div>


                        {/* =================================================
    IMAGEN DECORATIVA
================================================= */}

                        <motion.div
                            className="builder-header-visual"

                            initial={{
                                opacity: 0,
                                x: 30,
                                scale: 0.96
                            }}

                            animate={{
                                opacity: 1,
                                x: 0,
                                scale: 1
                            }}

                            transition={{
                                duration: 0.7,
                                delay: 0.2,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                        >

                            <img
                                src="/images/pc con slogan.svg"
                                alt="PC gaming"
                                className="builder-pc-image"
                                draggable={false}
                                onDragStart={(e) => e.preventDefault()}
                                onMouseDown={(e) => e.preventDefault()}
                            />

                        </motion.div>


                    </div>


                    {/* =================================================
                        PRECIO
                    ================================================= */}

                    <motion.div
                        className="builder-status"

                        initial={{
                            opacity: 0,
                            x: 30,
                            scale: 0.96
                        }}

                        animate={{
                            opacity: 1,
                            x: 0,
                            scale: 1
                        }}

                        transition={{
                            duration: 0.7,
                            delay: 0.2,
                            ease: [0.22, 1, 0.36, 1]
                        }}
                    >

                        <span>
                            {selectedMainCount}/8 componentes
                        </span>


                        <motion.strong
                            key={total}

                            initial={{
                                opacity: 0,
                                scale: 0.9
                            }}

                            animate={{
                                opacity: 1,
                                scale: 1
                            }}

                            transition={{
                                duration: 0.25
                            }}
                        >

                            S/ {total.toFixed(2)}

                        </motion.strong>


                        <small>
                            Precio estimado
                        </small>

                    </motion.div>


                </motion.section>


                {/* =================================================
                    LAYOUT PRINCIPAL
                ================================================= */}

                <section className="builder-layout">


                    {/* =================================================
                        COMPONENTES
                    ================================================= */}

                    <ScrollReveal
                        direction="left"
                        delay={0.05}
                    >

                        <div className="builder-components">


                            {/* =================================================
                                COMPONENTES PRINCIPALES
                            ================================================= */}

                            <motion.div
                                className="builder-section-title"

                                initial={{
                                    opacity: 0,
                                    y: 25
                                }}

                                whileInView={{
                                    opacity: 1,
                                    y: 0
                                }}

                                viewport={sectionViewport}

                                transition={{
                                    duration: 0.6,
                                    ease: [0.22, 1, 0.36, 1]
                                }}
                            >

                                <div>

                                    <span>
                                        COMPONENTES PRINCIPALES
                                    </span>

                                    <h2>
                                        Elige las piezas de tu SETUP
                                    </h2>

                                </div>


                                <button
                                    type="button"
                                    className="clear-build-button"
                                    onClick={handleClear}
                                >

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

                                        <path d="M10 11v6" />

                                        <path d="M14 11v6" />

                                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />

                                        <path d="M3 6h18" />

                                        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />

                                    </svg>

                                    <span>
                                        Limpiar selección
                                    </span>

                                </button>

                            </motion.div>


                            <div className="component-list">

                                {
                                    mainComponents.map(
                                        (
                                            component,
                                            index
                                        ) => (

                                            <motion.div
                                                key={component.key}

                                                initial={{
                                                    opacity: 0,
                                                    x: -35,
                                                    y: 15
                                                }}

                                                whileInView={{
                                                    opacity: 1,
                                                    x: 0,
                                                    y: 0
                                                }}

                                                viewport={rowViewport}

                                                transition={{
                                                    duration: 0.6,
                                                    delay: index * 0.06,
                                                    ease: [
                                                        0.22,
                                                        1,
                                                        0.36,
                                                        1
                                                    ]
                                                }}
                                            >

                                                <BuilderComponentRow

                                                    component={
                                                        component
                                                    }

                                                    index={
                                                        index
                                                    }

                                                    selected={
                                                        build[
                                                        component.key
                                                        ]
                                                    }

                                                    isOptional={
                                                        false
                                                    }

                                                    onSelect={
                                                        handleSelect
                                                    }

                                                    onRemove={
                                                        handleRemove
                                                    }

                                                />

                                            </motion.div>

                                        )
                                    )
                                }

                            </div>


                            {/* =================================================
                                COMPONENTES OPCIONALES
                            ================================================= */}

                            <motion.div
                                className="builder-section-title optional-section-title"

                                initial={{
                                    opacity: 0,
                                    y: 35
                                }}

                                whileInView={{
                                    opacity: 1,
                                    y: 0
                                }}

                                viewport={sectionViewport}

                                transition={{
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1]
                                }}
                            >

                                <div>

                                    <span>
                                        OPCIONALES
                                    </span>

                                    <h2>
                                        Completa tu setup
                                    </h2>

                                    <p>
                                        Agrega estos elementos
                                        solo si los necesitas.
                                    </p>

                                </div>

                            </motion.div>


                            <div className="component-list optional-list">

                                {
                                    optionalComponents.map(
                                        (
                                            component,
                                            index
                                        ) => (

                                            <motion.div
                                                key={component.key}

                                                initial={{
                                                    opacity: 0,
                                                    x: -30,
                                                    y: 15
                                                }}

                                                whileInView={{
                                                    opacity: 1,
                                                    x: 0,
                                                    y: 0
                                                }}

                                                viewport={rowViewport}

                                                transition={{
                                                    duration: 0.6,
                                                    delay: index * 0.07,
                                                    ease: [
                                                        0.22,
                                                        1,
                                                        0.36,
                                                        1
                                                    ]
                                                }}
                                            >

                                                <BuilderComponentRow

                                                    component={
                                                        component
                                                    }

                                                    index={
                                                        index
                                                    }

                                                    selected={
                                                        build[
                                                        component.key
                                                        ]
                                                    }

                                                    isOptional={
                                                        true
                                                    }

                                                    onSelect={
                                                        handleSelect
                                                    }

                                                    onRemove={
                                                        handleRemove
                                                    }

                                                />

                                            </motion.div>

                                        )
                                    )
                                }

                            </div>


                        </div>

                    </ScrollReveal>


                    {/* =================================================
                        RESUMEN
                    ================================================= */}

                    <ScrollReveal
                        direction="right"
                        delay={0.1}
                    >

                        <BuildSummary

                            build={
                                build
                            }

                            compatibility={
                                compatibility
                            }

                            mainComponents={
                                mainComponents
                            }

                            optionalComponents={
                                optionalComponents
                            }

                            selectedMainCount={
                                selectedMainCount
                            }

                            mainTotal={
                                mainTotal
                            }

                            optionalTotal={
                                optionalTotal
                            }

                            total={
                                total
                            }

                            power={
                                power
                            }

                            onFinish={() => {

                                console.log(
                                    "Revisar configuración"
                                );

                            }}

                        />

                    </ScrollReveal>


                </section>


                {/* =================================================
                    CONSEJO
                ================================================= */}

                <ScrollReveal
                    direction="up"
                    delay={0.05}
                >

                    <section className="builder-tip">

                        <motion.div
                            className="tip-icon"

                            initial={{
                                scale: 0.7,
                                rotate: -8,
                                opacity: 0
                            }}

                            whileInView={{
                                scale: 1,
                                rotate: 0,
                                opacity: 1
                            }}

                            viewport={sectionViewport}

                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                        >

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
                                className="lucide lucide-brick-wall-shield"
                            >

                                <path d="M12 9v1.258" />

                                <path d="M16 3v5.46" />

                                <path d="M21 9.118V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.75" />

                                <path d="M22 17.5c0 2.499-1.75 3.749-3.83 4.474a.5.5 0 0 1-.335-.005c-2.085-.72-3.835-1.97-3.835-4.47V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z" />

                                <path d="M3 15h7" />

                                <path d="M3 9h12.142" />

                                <path d="M8 15v6" />

                                <path d="M8 3v6" />

                            </svg>

                        </motion.div>


                        <motion.div

                            initial={{
                                opacity: 0,
                                x: 20
                            }}

                            whileInView={{
                                opacity: 1,
                                x: 0
                            }}

                            viewport={sectionViewport}

                            transition={{
                                duration: 0.6,
                                delay: 0.12
                            }}
                        >

                            <strong>
                                Construye con confianza
                            </strong>

                            <p>
                                ArmaTuPC verificará la compatibilidad
                                entre tus componentes antes de finalizar
                                tu configuración.
                            </p>

                        </motion.div>

                    </section>

                </ScrollReveal>


            </main>


            <Footer />

        </div>
    );
}


export default Builder;