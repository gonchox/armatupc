import {
    useNavigate
} from "react-router-dom";


// =========================================================
// SAVED BUILD COMPONENTS
// =========================================================

function SavedBuildComponents({
    build,
    onViewComponents
}) {

    const navigate =
        useNavigate();


    // =====================================================
    // ORDEN DE COMPONENTES
    // =====================================================

    const componentKeys = [

        "cpu",
        "cooler",
        "motherboard",
        "gpu",
        "case",
        "psu",
        "memory",
        "storage"

    ];


    // =====================================================
    // OBTENER PRODUCTO
    // =====================================================

    const getProduct =
        (key) => {

            const value =
                build?.[key];


            // =============================================
            // COMPONENTE VACÍO
            // =============================================

            if (
                value === null ||
                value === undefined
            ) {

                return null;

            }


            // =============================================
            // COMPONENTE MÚLTIPLE
            // =============================================
            /*
             * memory y storage tienen:
             *
             * multiple: true
             *
             * por lo que pueden llegar como:
             *
             * [
             *     {
             *         ...
             *     }
             * ]
             *
             * Para la miniatura mostramos
             * el primer producto.
             */

            if (
                Array.isArray(value)
            ) {

                if (
                    value.length === 0
                ) {

                    return null;

                }


                return value[0] || null;

            }


            // =============================================
            // COMPONENTE NORMAL
            // =============================================

            return value;

        };


    // =====================================================
    // NAVEGAR A COMPARACIÓN
    // =====================================================

    const handleComponentClick =
        (product) => {

            if (
                !product ||
                !product.slug
            ) {

                return;

            }


            navigate(
                `/comparacion/${product.slug}`
            );

        };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="saved-build-components">


            {/* =================================================
                COMPONENTES
            ================================================= */}

            <div className="saved-build-components-list">

                {
                    componentKeys.map(
                        (
                            key,
                            index
                        ) => {

                            const product =
                                getProduct(
                                    key
                                );


                            // =====================================
                            // SLOT VACÍO
                            // =====================================

                            if (
                                !product
                            ) {

                                return (

                                    <div
                                        key={`empty-${key}`}
                                        className="saved-build-component"
                                    >

                                        <span>
                                            —
                                        </span>

                                    </div>

                                );

                            }


                            // =====================================
                            // PRODUCTO
                            // =====================================

                            return (

                                <button
                                    key={
                                        product.id ||
                                        product.slug ||
                                        `component-${key}-${index}`
                                    }

                                    type="button"

                                    className="saved-build-component"

                                    onClick={() =>
                                        handleComponentClick(
                                            product
                                        )
                                    }

                                    title={
                                        product.name
                                            ? `Comparar ${product.name}`
                                            : "Comparar producto"
                                    }

                                    aria-label={
                                        product.name
                                            ? `Comparar ${product.name}`
                                            : "Comparar producto"
                                    }
                                >

                                    {
                                        product.imageUrl ? (

                                            <img
                                                src={
                                                    product.imageUrl
                                                }

                                                alt={
                                                    product.name ||
                                                    "Componente"
                                                }
                                            />

                                        ) : (

                                            <span>
                                                —
                                            </span>

                                        )
                                    }

                                </button>

                            );

                        }
                    )
                }

            </div>


            {/* =================================================
                VER COMPONENTES
            ================================================= */}

            <button
                type="button"

                className=
                "saved-build-components-button"

                onClick={() =>
                    onViewComponents?.()
                }
            >

                Ver componentes

                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >

                    <path
                        d="m6 9 6 6 6-6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                </svg>

            </button>


        </div>

    );

}


export default SavedBuildComponents;