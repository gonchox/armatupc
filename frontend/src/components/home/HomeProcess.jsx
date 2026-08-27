import { useEffect, useRef } from "react";

function HomeProcess() {

    const coreRef = useRef(null);

    useEffect(() => {

        const handleMouseMove = (event) => {

            const core = coreRef.current;

            if (!core) return;

            const rect =
                core.getBoundingClientRect();

            const x =
                (event.clientX - rect.left) / rect.width - 0.5;

            const y =
                (event.clientY - rect.top) / rect.height - 0.5;

            core.style.setProperty(
                "--mouse-x",
                `${x * 18}px`
            );

            core.style.setProperty(
                "--mouse-y",
                `${y * 18}px`
            );
        };


        window.addEventListener(
            "mousemove",
            handleMouseMove
        );


        return () => {

            window.removeEventListener(
                "mousemove",
                handleMouseMove
            );

        };

    }, []);


    return (

        <section className="home-process">


            {/* =================================================
                BACKGROUND
            ================================================= */}

            <div className="process-grid" />

            <div className="process-glow process-glow-left" />

            <div className="process-glow process-glow-right" />

            <div className="process-particles">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
            </div>


            {/* =================================================
                MAIN CONTENT
            ================================================= */}

            <div className="process-container">


                {/* =================================================
                    TOP
                ================================================= */}

                <div className="process-main">


                    {/* =================================================
                        LEFT CONTENT
                    ================================================= */}

                    <div className="process-copy">


                        <div className="process-label">

                            <span className="process-label-line" />

                            NUESTRO PROCESO

                        </div>


                        <h2>

                            <span>Encuentra.</span>

                            <span>Compara.</span>

                            <strong>Elige.</strong>

                        </h2>


                        <p>

                            Te ayudamos a tomar la mejor
                            decisión para tu setup.

                            Comparamos componentes,
                            precios y opciones para que
                            ahorres tiempo y dinero.

                        </p>


                        <div className="system-status">

                            <span className="status-dot" />

                            <span>
                                SISTEMA ACTIVO
                            </span>

                            <strong>
                                24/7
                            </strong>

                        </div>


                    </div>


                    {/* =================================================
                        3D CORE
                    ================================================= */}

                    <div
                        className="process-visual"
                        ref={coreRef}
                    >


                        {/* ORBIT 1 */}

                        <div className="orbit orbit-one">
                            <span />
                        </div>


                        {/* ORBIT 2 */}

                        <div className="orbit orbit-two">
                            <span />
                        </div>


                        {/* ORBIT 3 */}

                        <div className="orbit orbit-three">
                            <span />
                        </div>


                        {/* COMPONENTS */}

                        <div className="component component-cpu">

                            <div className="component-chip">
                                CPU
                            </div>

                            <span>CPU</span>

                        </div>


                        <div className="component component-gpu">

                            <div className="component-gpu-card">

                                <i />
                                <i />
                                <i />

                            </div>

                            <span>GPU</span>

                        </div>


                        <div className="component component-ram">

                            <div className="ram-stick">

                                <i />
                                <i />
                                <i />
                                <i />
                                <i />
                                <i />

                            </div>

                            <span>RAM</span>

                        </div>


                        <div className="component component-ssd">

                            <div className="ssd-card">

                                <b />
                                <b />

                            </div>

                            <span>SSD</span>

                        </div>


                        <div className="component component-psu">

                            <div className="psu-card">

                                <div />

                            </div>

                            <span>PSU</span>

                        </div>


                        {/* CENTRAL CORE */}

                        <div className="core-shadow" />

                        <div className="core-platform">

                            <div className="core-ring ring-back" />

                            <div className="core-ring ring-middle" />

                            <div className="core-ring ring-front" />


                            <div className="core-body">

                                <div className="core-inner">

                                    <span>
                                        AT
                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* LIGHT BEAMS */}

                        <div className="beam beam-top" />

                        <div className="beam beam-left" />

                        <div className="beam beam-right" />

                        <div className="beam beam-bottom" />


                    </div>


                    {/* =================================================
                        RIGHT HUD
                    ================================================= */}

                    <div className="process-hud">


                        <div className="hud-card realtime">

                            <div className="hud-icon">
                                ⚡
                            </div>

                            <div>

                                <strong>
                                    Datos en tiempo real
                                </strong>

                                <span>
                                    Precios actualizados
                                    constantemente
                                </span>

                            </div>

                        </div>


                        <div className="hud-card compatibility">

                            <span className="hud-title">
                                COMPATIBILIDAD
                            </span>


                            <div className="compatibility-ring">

                                <span>
                                    98%
                                </span>

                            </div>


                            <p>
                                Alta compatibilidad
                                entre componentes
                            </p>

                        </div>


                    </div>

                </div>


                {/* =================================================
                    PROCESS STEPS
                ================================================= */}

                <div className="process-steps">


                    {/* STEP 1 */}

                    <div className="process-step step-blue">

                        <div className="step-number">
                            01
                        </div>

                        <div className="step-icon">
                            ⌕
                        </div>

                        <div className="step-content">

                            <h3>
                                ENCUENTRA
                            </h3>

                            <p>
                                Explora miles de
                                componentes de
                                las mejores marcas.
                            </p>

                            <strong>
                                +10,000
                            </strong>

                            <span>
                                PRODUCTOS DISPONIBLES
                            </span>

                        </div>

                    </div>


                    {/* CONNECTOR */}

                    <div className="step-connector connector-blue">
                        <span />
                        <span />
                        <span />
                        <b>→</b>
                    </div>


                    {/* STEP 2 */}

                    <div className="process-step step-purple">

                        <div className="step-number">
                            02
                        </div>

                        <div className="step-icon">
                            ⇄
                        </div>

                        <div className="step-content">

                            <h3>
                                COMPARA
                            </h3>

                            <p>
                                Compara precios,
                                rendimiento y
                                compatibilidad.
                            </p>

                            <strong>
                                +50
                            </strong>

                            <span>
                                TIENDAS COMPARADAS
                            </span>

                        </div>

                    </div>


                    {/* CONNECTOR */}

                    <div className="step-connector connector-purple">
                        <span style={{ background: "#8b5cf6" }} />
                        <span style={{ background: "#8b5cf6" }} />
                        <span style={{ background: "#8b5cf6" }} />
                        <b>→</b>
                    </div>


                    {/* STEP 3 */}

                    <div className="process-step step-green">

                        <div className="step-number">
                            03
                        </div>

                        <div className="step-icon">
                            ✓
                        </div>

                        <div className="step-content">

                            <h3>
                                ELIGE
                            </h3>

                            <p>
                                Elige la mejor opción
                                para tu PC y compra
                                con confianza.
                            </p>

                            <strong>
                                100%
                            </strong>

                            <span>
                                DECISIONES INTELIGENTES
                            </span>

                        </div>

                    </div>

                </div>




            </div>

        </section>

    );

}


export default HomeProcess;