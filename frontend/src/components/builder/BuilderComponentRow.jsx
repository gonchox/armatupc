import SelectedProduct
    from "./SelectedProduct";

import SelectComponentButton
    from "./SelectComponentButton";


// =========================================================
// BUILDER COMPONENT ROW
// =========================================================

function BuilderComponentRow({
    component,
    index,
    selected,
    isOptional = false,
    onSelect,
    onRemove
}) {


    return (

        <article

            className={`component-row ${selected
                    ? "component-selected"
                    : ""
                } ${isOptional
                    ? "optional-component-row"
                    : ""
                }`}

        >


            {/* =================================================
                NUMERO
            ================================================= */}

            {
                !isOptional ? (

                    <div className="component-number">

                        {index + 1}

                    </div>

                ) : (

                    <div className="component-number optional-number">

                        +

                    </div>

                )
            }


            {/* =================================================
                ICONO
            ================================================= */}

            <div className="component-icon">

                {component.icon}

            </div>


            {/* =================================================
                INFORMACION
            ================================================= */}

            <div className="component-info">

                <span className="component-name">

                    {component.name}


                    {
                        isOptional && (

                            <span className="optional-badge">

                                OPCIONAL

                            </span>

                        )
                    }

                </span>


                <span className="component-description">

                    {component.description}

                </span>

            </div>


            {/* =================================================
                CONTENIDO
            ================================================= */}

            {
                selected ? (

                    <SelectedProduct

                        component={
                            component
                        }

                        selected={
                            selected
                        }

                        onRemove={
                            onRemove
                        }

                    />

                ) : (

                    <SelectComponentButton

                        component={
                            component
                        }

                        onSelect={
                            onSelect
                        }

                    />

                )
            }


        </article>

    );

}


export default BuilderComponentRow;