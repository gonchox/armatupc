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
                        ? "✓"
                        : "!"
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