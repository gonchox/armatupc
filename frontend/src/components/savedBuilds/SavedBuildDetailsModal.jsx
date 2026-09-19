import {
    useEffect
} from "react";


// =========================================================
// SAVED BUILD DETAILS MODAL
// =========================================================

function SavedBuildDetailsModal({
    savedBuild,
    onClose,
    onLoad
}) {


    // =====================================================
    // ESC / BLOQUEAR SCROLL
    // =====================================================

    useEffect(() => {

        if (!savedBuild) {
            return;
        }


        const handleKeyDown =
            (event) => {

                if (
                    event.key === "Escape"
                ) {

                    onClose();

                }

            };


        document.addEventListener(
            "keydown",
            handleKeyDown
        );


        document.body.style.overflow =
            "hidden";


        return () => {

            document.removeEventListener(
                "keydown",
                handleKeyDown
            );

            document.body.style.overflow =
                "";

        };

    }, [
        savedBuild,
        onClose
    ]);


    // =====================================================
    // VALIDACIÓN
    // =====================================================

    if (!savedBuild) {
        return null;
    }


    // =====================================================
    // BUILD
    // =====================================================

    const build =
        savedBuild.build || {};


    // =====================================================
    // ORDEN DE COMPONENTES
    // =====================================================
    /*
     * IMPORTANTE:
     *
     * No usamos Object.entries(build)
     * porque memory y storage son arrays.
     *
     * También evitamos depender del orden
     * en el que las propiedades fueron guardadas.
     */

    const componentOrder = [

        {
            key: "cpu",
            label: "Procesador"
        },

        {
            key: "cooler",
            label: "CPU Cooler"
        },

        {
            key: "motherboard",
            label: "Placa madre"
        },

        {
            key: "gpu",
            label: "Tarjeta gráfica"
        },

        {
            key: "case",
            label: "Gabinete"
        },

        {
            key: "psu",
            label: "Fuente de poder"
        },

        {
            key: "memory",
            label: "Memoria"
        },

        {
            key: "storage",
            label: "Almacenamiento"
        }

    ];


    // =====================================================
    // OBTENER VALOR DEL COMPONENTE
    // =====================================================

    const getProductValue =
        (key) => {

            return build?.[key];

        };


    // =====================================================
    // OBTENER PRODUCTO PRINCIPAL
    // =====================================================
    /*
     * Los componentes normales son objetos.
     *
     * memory y storage pueden ser arrays:
     *
     * memory: [
     *     {...}
     * ]
     *
     * storage: [
     *     {...}
     * ]
     *
     * Para mostrar la tarjeta utilizamos
     * el primer producto.
     */

    const getDisplayProduct =
        (key) => {

            const value =
                getProductValue(
                    key
                );


            if (
                value === null ||
                value === undefined
            ) {

                return null;

            }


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


            return value;

        };


    // =====================================================
    // OBTENER TODOS LOS PRODUCTOS
    // =====================================================

    const getProducts =
        (key) => {

            const value =
                getProductValue(
                    key
                );


            if (
                value === null ||
                value === undefined
            ) {

                return [];

            }


            if (
                Array.isArray(value)
            ) {

                return value.filter(
                    (product) =>
                        product &&
                        typeof product === "object"
                );

            }


            if (
                typeof value === "object"
            ) {

                return [value];

            }


            return [];

        };


    // =====================================================
    // NOMBRE
    // =====================================================

    const getProductName =
        (product) => {

            return (

                product?.name ||

                product?.productName ||

                product?.title ||

                "Componente"

            );

        };


    // =====================================================
    // IMAGEN
    // =====================================================

    const getProductImage =
        (product) => {

            return (

                product?.imageUrl ||

                product?.image ||

                product?.imageURL ||

                product?.thumbnail ||

                ""

            );

        };


    // =====================================================
    // PRECIO DE UN PRODUCTO
    // =====================================================

    const getSingleProductPrice =
        (product) => {

            if (!product) {
                return 0;
            }


            const price =

                product?.price ??

                product?.salePrice ??

                product?.currentPrice ??

                0;


            const numericPrice =
                Number(price);


            if (
                Number.isNaN(
                    numericPrice
                )
            ) {

                return 0;

            }


            return numericPrice;

        };


    // =====================================================
    // PRECIO DE COMPONENTE
    // =====================================================
    /*
     * Si memory/storage tienen varios productos,
     * se suman todos.
     */

    const getComponentPrice =
        (key) => {

            const products =
                getProducts(
                    key
                );


            return products.reduce(
                (
                    total,
                    product
                ) => {

                    return (
                        total +
                        getSingleProductPrice(
                            product
                        )
                    );

                },
                0
            );

        };


    // =====================================================
    // PRECIO FORMATEADO
    // =====================================================

    const formatPrice =
        (price) => {

            return `S/ ${price.toLocaleString(
                "es-PE",
                {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }
            )}`;

        };


    // =====================================================
    // CONTAR CATEGORÍAS SELECCIONADAS
    // =====================================================

    const selectedComponents =
        componentOrder.filter(
            (component) => {

                const products =
                    getProducts(
                        component.key
                    );


                return (
                    products.length > 0
                );

            }
        );


    const componentCount =
        selectedComponents.length;


    // =====================================================
    // PRECIO TOTAL
    // =====================================================

    const total =
        componentOrder.reduce(
            (
                sum,
                component
            ) => {

                return (
                    sum +
                    getComponentPrice(
                        component.key
                    )
                );

            },
            0
        );


    const formattedTotal =
        formatPrice(
            total
        );


    // =====================================================
    // CARGAR CONFIGURACIÓN
    // =====================================================

    const handleLoad =
        () => {

            if (onLoad) {

                onLoad(
                    savedBuild
                );

            }


            onClose();

        };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div
            className="saved-build-details-overlay"

            onMouseDown={
                (event) => {

                    if (
                        event.target ===
                        event.currentTarget
                    ) {

                        onClose();

                    }

                }
            }
        >

            <div
                className="saved-build-details-modal"

                role="dialog"

                aria-modal="true"

                aria-labelledby=
                "saved-build-details-title"
            >


                {/* =================================================
                    HEADER
                ================================================= */}

                <div
                    className=
                    "saved-build-details-header"
                >

                    <div
                        className=
                        "saved-build-details-heading"
                    >

                        <span
                            className=
                            "saved-build-details-eyebrow"
                        >

                            CONFIGURACIÓN GUARDADA

                        </span>


                        <h2
                            id=
                            "saved-build-details-title"
                        >

                            {savedBuild.name}

                        </h2>


                        <p>

                            Detalle de los componentes utilizados
                            en esta configuración.

                        </p>

                    </div>


                    <button
                        type="button"

                        className=
                        "saved-build-details-close"

                        onClick={
                            onClose
                        }

                        aria-label="Cerrar"
                    >

                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >

                            <path
                                d="M6 6l12 12"
                                strokeLinecap="round"
                            />

                            <path
                                d="M18 6L6 18"
                                strokeLinecap="round"
                            />

                        </svg>

                    </button>

                </div>


                {/* =================================================
                    SUMMARY
                ================================================= */}

                <div
                    className=
                    "saved-build-details-summary"
                >


                    {/* =============================================
                        COMPONENTES
                    ============================================= */}

                    <div
                        className=
                        "saved-build-details-summary-item"
                    >

                        <span>
                            COMPONENTES
                        </span>

                        <strong>
                            {componentCount}/8
                        </strong>

                    </div>


                    <div
                        className=
                        "saved-build-details-summary-divider"
                    />


                    {/* =============================================
                        ESTADO
                    ============================================= */}

                    <div
                        className=
                        "saved-build-details-summary-item"
                    >

                        <span>
                            ESTADO
                        </span>


                        <strong
                            className=
                            "saved-build-details-complete"
                        >

                            <span
                                className=
                                "saved-build-details-status-dot"
                            />


                            {
                                componentCount === 8
                                    ? "Completa"
                                    : "Incompleta"
                            }

                        </strong>

                    </div>


                    <div
                        className=
                        "saved-build-details-summary-divider"
                    />


                    {/* =============================================
                        PRECIO
                    ============================================= */}

                    <div
                        className="
                            saved-build-details-summary-item
                            saved-build-details-total
                        "
                    >

                        <span>
                            PRECIO ESTIMADO
                        </span>


                        <strong>
                            {formattedTotal}
                        </strong>

                    </div>

                </div>


                {/* =================================================
                    COMPONENTES
                ================================================= */}

                <div
                    className=
                    "saved-build-details-content"
                >


                    {/* =============================================
                        SECTION TITLE
                    ============================================= */}

                    <div
                        className=
                        "saved-build-details-section-title"
                    >

                        <div>

                            <span>
                                COMPONENTES
                            </span>

                            <h3>
                                Tu configuración
                            </h3>

                        </div>


                        <span
                            className=
                            "saved-build-details-count"
                        >

                            {componentCount} seleccionados

                        </span>

                    </div>


                    {/* =============================================
                        GRID
                    ============================================= */}

                    <div
                        className=
                        "saved-build-details-grid"
                    >

                        {
                            componentOrder.map(
                                (
                                    component,
                                    index
                                ) => {

                                    const products =
                                        getProducts(
                                            component.key
                                        );


                                    const product =
                                        getDisplayProduct(
                                            component.key
                                        );


                                    const image =
                                        getProductImage(
                                            product
                                        );


                                    const price =
                                        getComponentPrice(
                                            component.key
                                        );


                                    const hasMultiple =
                                        products.length > 1;


                                    return (

                                        <div
                                            className=
                                            "saved-build-details-component"

                                            key={
                                                component.key
                                            }
                                        >


                                            {/* =================================
                                                NÚMERO
                                            ================================= */}

                                            <div
                                                className=
                                                "saved-build-details-component-number"
                                            >

                                                {
                                                    String(
                                                        index + 1
                                                    ).padStart(
                                                        2,
                                                        "0"
                                                    )
                                                }

                                            </div>


                                            {/* =================================
                                                IMAGEN
                                            ================================= */}

                                            <div
                                                className=
                                                "saved-build-details-component-image"
                                            >

                                                {
                                                    image ? (

                                                        <img
                                                            src={
                                                                image
                                                            }

                                                            alt={
                                                                getProductName(
                                                                    product
                                                                )
                                                            }
                                                        />

                                                    ) : (

                                                        <div
                                                            className=
                                                            "saved-build-details-no-image"
                                                        >

                                                            <svg
                                                                viewBox="0 0 24 24"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="1.5"
                                                            >

                                                                <rect
                                                                    x="3"
                                                                    y="4"
                                                                    width="18"
                                                                    height="16"
                                                                    rx="2"
                                                                />

                                                                <path
                                                                    d="M7 15l3-3 3 3 2-2 3 3"
                                                                />

                                                            </svg>

                                                        </div>

                                                    )
                                                }

                                            </div>


                                            {/* =================================
                                                INFORMACIÓN
                                            ================================= */}

                                            <div
                                                className=
                                                "saved-build-details-component-info"
                                            >

                                                <span
                                                    className=
                                                    "saved-build-details-component-type"
                                                >

                                                    {
                                                        component.label
                                                    }

                                                </span>


                                                <strong>

                                                    {
                                                        getProductName(
                                                            product
                                                        )
                                                    }

                                                </strong>


                                                {
                                                    hasMultiple && (

                                                        <small>

                                                            {
                                                                products.length
                                                            }{" "}

                                                            componentes seleccionados

                                                        </small>

                                                    )
                                                }


                                                {
                                                    !hasMultiple &&
                                                    product?.brand && (

                                                        <small>

                                                            {
                                                                product.brand
                                                            }

                                                        </small>

                                                    )
                                                }

                                            </div>


                                            {/* =================================
                                                PRECIO
                                            ================================= */}

                                            <div
                                                className=
                                                "saved-build-details-component-price"
                                            >

                                                <span>
                                                    PRECIO
                                                </span>


                                                <strong>
                                                    {
                                                        formatPrice(
                                                            price
                                                        )
                                                    }
                                                </strong>

                                            </div>

                                        </div>

                                    );

                                }
                            )
                        }


                        {/* =============================================
                            SIN COMPONENTES
                        ============================================= */}

                        {
                            componentCount === 0 && (

                                <div
                                    className=
                                    "saved-build-details-empty"
                                >

                                    No hay componentes registrados
                                    en esta configuración.

                                </div>

                            )
                        }

                    </div>

                </div>


                {/* =================================================
                    FOOTER
                ================================================= */}

                <div
                    className=
                    "saved-build-details-footer"
                >

                    <div
                        className=
                        "saved-build-details-footer-info"
                    >

                        <span>
                            ID DE CONFIGURACIÓN
                        </span>


                        <strong>
                            #{savedBuild.id}
                        </strong>

                    </div>


                    <div
                        className=
                        "saved-build-details-actions"
                    >


                        {/* =========================================
                            CERRAR
                        ========================================= */}

                        <button
                            type="button"

                            className=
                            "saved-build-details-secondary"

                            onClick={
                                onClose
                            }
                        >

                            Cerrar

                        </button>


                        {/* =========================================
                            CARGAR
                        ========================================= */}

                        <button
                            type="button"

                            className=
                            "saved-build-details-load"

                            onClick={
                                handleLoad
                            }
                        >

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >

                                <path
                                    d="M12 3v12"
                                    strokeLinecap="round"
                                />

                                <path
                                    d="m7 10 5 5 5-5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />

                                <path
                                    d="M5 21h14"
                                    strokeLinecap="round"
                                />

                            </svg>


                            Cargar configuración

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}


export default SavedBuildDetailsModal;