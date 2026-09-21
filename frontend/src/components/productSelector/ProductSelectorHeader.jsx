import "../../styles/productSelector/ProductSelectorHeader.css";
import "../../styles/productSelector/ProductSelectorHeroIllustrations.css";

import gpuIllustration from "../../assets/illustrations/gpu.svg";
import caseIllustration from "../../assets/illustrations/case.svg";
import mbIllustration from "../../assets/illustrations/mb.webp";
import coolerIllustration from "../../assets/illustrations/cooler.webp";
import ramIllustration from "../../assets/illustrations/ram.webp";
import disksIllustration from "../../assets/illustrations/disks.webp";
import psuIllustration from "../../assets/illustrations/psu.webp";
import monitorIllustration from "../../assets/illustrations/monitor.webp";
import keyboardIllustration from "../../assets/illustrations/keyboard.webp";
import mouseIllustration from "../../assets/illustrations/mouse.webp";
import upsIllustration from "../../assets/illustrations/ups.webp";

function ProductSelectorHeader({
    componentName,
    componentSlug,
    productsCount
}) {

    const renderHeroIllustration = () => {

        switch (componentSlug) {

            // =================================================
            // CPU
            // =================================================

            case "cpu":
                return (
                    <div className="selector-chip">

                        <div className="selector-chip-inner">

                            <span className="selector-chip-brand">
                                CPU
                            </span>

                            <span className="selector-chip-line"></span>

                            <span className="selector-chip-core">
                                ARMATUPC
                            </span>

                        </div>

                        <div className="selector-chip-pins selector-chip-pins-top">
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                        <div className="selector-chip-pins selector-chip-pins-bottom">
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                        <div className="selector-chip-pins selector-chip-pins-left">
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                        <div className="selector-chip-pins selector-chip-pins-right">
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                    </div>
                );


            // =================================================
            // GPU
            // SVG
            // =================================================

            case "gpu":
                return (
                    <div className="selector-gpu">

                        <img
                            src={gpuIllustration}
                            alt=""
                            className="selector-gpu-svg"
                        />

                    </div>
                );


            // =================================================
            // RAM
            // =================================================

            case "ram":
                return (
                    <div className="selector-ram">

                        <img
                            src={ramIllustration}
                            alt=""
                            className="selector-ram-svg"
                        />

                    </div>
                );


            // =================================================
            // MOTHERBOARD
            // =================================================

            case "motherboard":
                return (
                    <div className="selector-motherboard">

                        <img
                            src={mbIllustration}
                            alt=""
                            className="selector-motherboard-svg"
                        />

                    </div>
                );


            // =================================================
            // STORAGE
            // =================================================

            case "almacenamiento":
                return (
                    <div className="selector-ssd">

                        <img
                            src={disksIllustration}
                            alt=""
                            className="selector-ssd-svg"
                        />

                    </div>
                );


            // =================================================
            // CPU COOLER
            // =================================================

            case "refrigeración_cpu":
                return (
                    <div className="selector-cooler">

                        <img
                            src={coolerIllustration}
                            alt=""
                            className="selector-cooler-svg"
                        />

                    </div>
                );


            // =================================================
            // CASE
            // SVG
            // =================================================

            case "case":
                return (
                    <div className="selector-case">

                        <img
                            src={caseIllustration}
                            alt=""
                            className="selector-case-svg"
                        />

                    </div>
                );


            // =================================================
            // PSU
            // =================================================

            case "psu":
                return (
                    <div className="selector-psu">

                        <img
                            src={psuIllustration}
                            alt=""
                            className="selector-psu-svg"
                        />

                    </div>
                );


            // =================================================
            // MONITOR
            // =================================================

            case "monitor":
                return (
                    <div className="selector-monitor">

                        <img
                            src={monitorIllustration}
                            alt=""
                            className="selector-monitor-svg"
                        />

                    </div>
                );


            // =================================================
            // KEYBOARD
            // =================================================

            case "teclado":
                return (
                    <div className="selector-keyboard">

                        <img
                            src={keyboardIllustration}
                            alt=""
                            className="selector-keyboard-svg"
                        />

                    </div>
                );


            // =================================================
            // MOUSE
            // =================================================

            case "mouse":
                return (
                    <div className="selector-mouse">

                        <img
                            src={mouseIllustration}
                            alt=""
                            className="selector-mouse-svg"
                        />

                    </div>
                );


            // =================================================
            // UPS
            // =================================================

            case "ups":
                return (
                    <div className="selector-ups">

                        <img
                            src={upsIllustration}
                            alt=""
                            className="selector-ups-svg"
                        />

                    </div>
                );


            // =================================================
            // DEFAULT
            // =================================================

            default:
                return (
                    <div className="selector-generic-device">
                        <span>{componentName}</span>
                        <small>ARMATUPC</small>
                    </div>
                );
        }
    };


    const getHeroSlogan = () => {

        switch (componentSlug) {

            case "cpu":
                return (
                    <>
                        Potencia
                        <br />
                        para tus ideas
                    </>
                );

            case "gpu":
                return (
                    <>
                        Gráficos
                        <br />
                        sin límites
                    </>
                );

            case "ram":
                return (
                    <>
                        Velocidad
                        <br />
                        para todo
                    </>
                );

            case "motherboard":
                return (
                    <>
                        El corazón
                        <br />
                        de tu PC
                    </>
                );

            case "almacenamiento":
                return (
                    <>
                        Todo
                        <br />
                        más rápido
                    </>
                );

            case "refrigeración_cpu":
                return (
                    <>
                        Mantén
                        <br />
                        todo fresco
                    </>
                );

            case "case":
                return (
                    <>
                        Tu setup
                        <br />
                        empieza aquí
                    </>
                );

            case "psu":
                return (
                    <>
                        Energía
                        <br />
                        que necesitas
                    </>
                );

            case "monitor":
                return (
                    <>
                        Mira
                        <br />
                        cada detalle
                    </>
                );

            case "teclado":
                return (
                    <>
                        Cada tecla
                        <br />
                        cuenta
                    </>
                );

            case "mouse":
                return (
                    <>
                        Precisión
                        <br />
                        en tus manos
                    </>
                );

            case "ups":
                return (
                    <>
                        Protege
                        <br />
                        tu equipo
                    </>
                );

            default:
                return (
                    <>
                        Potencia
                        <br />
                        para tus ideas
                    </>
                );
        }
    };


    return (
        <section className="selector-header">

            {/* =================================================
                DECORACIÓN DE FONDO
            ================================================= */}

            <div
                className="selector-hero-decoration"
                aria-hidden="true"
            >

                <div className="selector-hero-grid"></div>

                <div className="selector-hero-slogan">
                    {getHeroSlogan()}
                </div>

                {/* =================================================
                    ILUSTRACIÓN DE LA CATEGORÍA
                ================================================= */}

                {renderHeroIllustration()}

            </div>


            {/* =================================================
                CONTENIDO
            ================================================= */}

            <div className="selector-header-content">

                <span className="selector-label">
                    ARMA TU PC
                </span>

                <h1>
                    Elige un{" "}
                    <span className="selector-title-highlight">
                        {componentName}
                    </span>
                </h1>

                <p className="selector-header-description">
                    Selecciona el {componentName.toLowerCase()} que
                    quieres agregar a tu configuración.
                </p>


                {/* =================================================
                    BENEFICIOS
                ================================================= */}

                <div className="selector-header-features">

                    <div className="selector-header-feature">

                        <div className="selector-feature-icon">

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M13 2L4 14h6l-1 8 9-12h-6l1-8Z"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>

                        </div>

                        <div>
                            <strong>
                                Rendimiento real
                            </strong>

                            <span>
                                Datos actualizados
                            </span>
                        </div>

                    </div>


                    <div className="selector-header-feature">

                        <div className="selector-feature-icon">

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M12 3 5 6v5c0 4.7 2.9 8.8 7 10 4.1-1.2 7-5.3 7-10V6l-7-3Z"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />

                                <path
                                    d="m9.5 12 1.7 1.7 3.5-3.5"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />

                            </svg>

                        </div>

                        <div>
                            <strong>
                                Compatibilidad garantizada
                            </strong>

                            <span>
                                Solo productos verificados
                            </span>
                        </div>

                    </div>


                    <div className="selector-header-feature">

                        <div className="selector-feature-icon">

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="m20 13-7 7-9-9V4h7l9 9Z"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />

                                <circle
                                    cx="8.5"
                                    cy="8.5"
                                    r="1.2"
                                    fill="currentColor"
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

                </div>

            </div>


            {/* =================================================
                CONTADOR
            ================================================= */}

            <div className="selector-products-counter">

                <div className="selector-products-counter-icon">

                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                    >
                        <rect
                            x="7"
                            y="7"
                            width="10"
                            height="10"
                            rx="1"
                            stroke="currentColor"
                            strokeWidth="1.7"
                        />

                        <path
                            d="M9 1v4M13 1v4M17 1v4M9 19v4M13 19v4M17 19v4M1 9h4M1 13h4M1 17h4M19 9h4M19 13h4M19 17h4"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        />

                    </svg>

                </div>


                <div className="selector-products-counter-text">

                    <strong>
                        {productsCount} productos encontrados
                    </strong>

                    <span>
                        en la categoría {componentName}
                    </span>

                </div>

            </div>

        </section>
    );
}

export default ProductSelectorHeader;