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


    const isMultiple =
        component.multiple === true;


    // =====================================================
    // TEXTO PARA AGREGAR OTRO
    // =====================================================

    const getAddAnotherText = () => {

        switch (component.key) {

            case "memory":
                return "+ Agregar otra memoria";

            case "storage":
                return "+ Agregar otro almacenamiento";

            case "gpu":
                return "+ Agregar otra GPU";

            default:
                return "+ Agregar otro";

        }

    };


    // =====================================================
    // PRODUCTOS SELECCIONADOS
    // =====================================================

    const selectedProducts =
        isMultiple

            ? (
                Array.isArray(selected)
                    ? selected
                    : []
            )

            : (
                selected
                    ? [selected]
                    : []
            );


    const hasProducts =
        selectedProducts.length > 0;


    return (

        <article

            className={`component-row ${hasProducts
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

                {
                    typeof component.icon === "string" &&
                        component.icon.startsWith("/images/")

                        ? (

                            <img
                                src={component.icon}
                                alt={component.name}
                            />

                        )

                        : (

                            component.icon

                        )
                }

            </div>


            {/* =================================================
                INFORMACION DEL COMPONENTE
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
                CHECK DE COMPONENTE SELECCIONADO
                ESTÁ ENTRE COMPONENT-INFO Y PRODUCTO
            ================================================= */}

            {
                hasProducts && (

                    <span
                        className="component-selected-check"
                        title="Componente seleccionado"
                        aria-label="Componente seleccionado"
                    >

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >

                            <path d="M5 12l4 4L19 6" />

                        </svg>

                    </span>

                )
            }


            {/* =================================================
                CONTENIDO
            ================================================= */}

            {
                hasProducts ? (

                    <div className="selected-products-container">

                        {
                            selectedProducts.map(
                                (
                                    product,
                                    productIndex
                                ) => (

                                    <SelectedProduct

                                        key={
                                            productIndex
                                        }

                                        component={
                                            component
                                        }

                                        selected={
                                            product
                                        }

                                        itemIndex={
                                            productIndex
                                        }

                                        onRemove={
                                            onRemove
                                        }

                                    />

                                )
                            )
                        }


                        {/* =========================================
                            AGREGAR OTRO
                        ========================================= */}

                        {
                            isMultiple && (

                                <button

                                    type="button"

                                    className="add-another-button"

                                    onClick={() =>
                                        onSelect(
                                            component
                                        )
                                    }

                                >

                                    {
                                        getAddAnotherText()
                                    }

                                </button>

                            )
                        }

                    </div>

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