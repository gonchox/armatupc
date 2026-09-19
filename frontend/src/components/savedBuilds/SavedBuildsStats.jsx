/* =========================================================
   SAVED BUILDS — STATS
========================================================= */

function SavedBuildsStats({
    count,
    configuredComponents,
    lastConfiguration
}) {

    return (

        <section className="saved-builds-stats">

            {/* =====================================================
                COMPONENTES CONFIGURADOS
            ===================================================== */}

            <div className="saved-build-stat">

                <div className="saved-build-stat-icon">

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >

                        <rect
                            x="4"
                            y="4"
                            width="16"
                            height="16"
                            rx="2"
                        />

                        <rect
                            x="8"
                            y="8"
                            width="8"
                            height="8"
                            rx="1"
                        />

                        <path d="M9 1v3" />
                        <path d="M15 1v3" />
                        <path d="M9 20v3" />
                        <path d="M15 20v3" />

                        <path d="M20 9h3" />
                        <path d="M20 14h3" />

                        <path d="M1 9h3" />
                        <path d="M1 14h3" />

                    </svg>

                </div>


                <div className="saved-build-stat-content">

                    <strong>
                        {configuredComponents}
                    </strong>

                    <span>
                        Componentes configurados
                    </span>

                </div>

            </div>


            {/* =====================================================
                ÚLTIMA CONFIGURACIÓN
            ===================================================== */}

            <div className="saved-build-stat">

                <div className="saved-build-stat-icon">

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >

                        <circle
                            cx="12"
                            cy="12"
                            r="9"
                        />

                        <polyline
                            points="12 7 12 12 15 14"
                        />

                    </svg>

                </div>


                <div className="saved-build-stat-content">

                    <strong>
                        {lastConfiguration}
                    </strong>

                    <span>
                        Última configuración
                    </span>

                </div>

            </div>


            {/* =====================================================
                CONFIGURACIONES GUARDADAS
            ===================================================== */}

            <div className="saved-builds-stats-main">

                <div className="saved-builds-stats-icon">

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >

                        <path d="M6 3h12v18l-6-4-6 4z" />

                    </svg>

                </div>


                <div className="saved-builds-stats-content">

                    <strong>
                        {count}
                    </strong>

                    <span>
                        Configuraciones guardadas
                    </span>

                    <small>
                        Sigue creando tu setup ideal
                    </small>

                </div>

            </div>

        </section>

    );
}


export default SavedBuildsStats;