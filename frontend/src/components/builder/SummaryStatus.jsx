// =========================================================
// SUMMARY STATUS
// =========================================================

function SummaryStatus({
    compatibility,
    selectedMainCount
}) {

    const isCompatible =
        compatibility?.compatible !== false;


    const issues =
        compatibility?.issues || [];


    let title;

    let description;


    if (!isCompatible) {

        title =
            "Hay incompatibilidades";

        description =
            `${issues.length} incompatibilidad${issues.length !== 1
                ? "es"
                : ""
            } detectada${issues.length !== 1
                ? "s"
                : ""
            }`;

    } else if (
        selectedMainCount === 8
    ) {

        title =
            "Configuración completa";

        description =
            "Todos los componentes principales seleccionados";

    } else {

        title =
            "Configuración inicial";

        description =
            "Selecciona tus componentes";

    }


    return (

        <div

            className={`summary-status ${!isCompatible
                ? "summary-status-error"
                : ""
                }`}

        >

            <div className="status-icon">

                {
                    isCompatible
                        ? <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-check"><path d="M18 6 7 17l-5-5" /><path d="m22 10-7.5 7.5L13 16" /></svg>
                        : <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-triangle-alert"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>
                }

            </div>


            <div>

                <strong>

                    {title}

                </strong>


                <p>

                    {description}

                </p>

            </div>

        </div>

    );

}


export default SummaryStatus;