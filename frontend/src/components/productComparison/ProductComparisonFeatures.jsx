import "../../styles/productComparison/ComparisonFeatures.css";


function ProductComparisonFeatures({ product }) {

    if (!product?.specifications) {
        return null;
    }


    const specifications =
        product.specifications;


    // =========================================================
    // ORDEN DE CARACTERÍSTICAS
    // =========================================================

    const featurePriority = {

        cpu: [
            "socket",
            "cores",
            "threads",
            "boostClock"
        ],

        gpu: [
            "chipset",
            "memory",
            "interface",
            "boostClock"
        ],

        ram: [
            "type",
            "capacity",
            "speed",
            "latency"
        ],

        motherboard: [
            "socket",
            "chipset",
            "formFactor",
            "memoryType"
        ],

        case: [
            "color",
            "usbFront",
            "sidePanel",
            "formFactor"
        ],

        psu: [
            "wattage",
            "efficiency",
            "modular",
            "pcieVersion"
        ],

        almacenamiento: [
            "interface",
            "protocol",
            "nandType",
            "capacity"
        ],

        "refrigeración_cpu": [
            "type",
            "radiatorSize",
            "fanSize",
            "fans"
        ],

        monitor: [
            "screenSize",
            "resolution",
            "panelType",
            "refreshRate"
        ],

        ups: [
            "power",
            "capacity",
            "outlets",
            "avr"
        ],

        mouse: [
            "dpi",
            "sensor",
            "connection",
            "pollingRate"
        ],

        teclado: [
            "switch",
            "connection",
            "formFactor",
            "rgb"
        ]

    };


    // =========================================================
    // CATEGORÍA
    // =========================================================

    const category = (
        product.categorySlug ||
        product.categoryName ||
        ""
    ).toLowerCase();


    const priority =
        featurePriority[category] || [];


    // =========================================================
    // OBTENER CARACTERÍSTICAS
    // =========================================================

    let features = priority
        .filter(key => {

            const value =
                specifications[key];

            return (
                value !== undefined &&
                value !== null &&
                value !== ""
            );

        })
        .slice(0, 4);


    // =========================================================
    // FALLBACK
    // =========================================================

    if (!features.length) {

        features = Object.keys(specifications)
            .filter(key => {

                const value =
                    specifications[key];

                return (
                    value !== undefined &&
                    value !== null &&
                    value !== "" &&
                    !Array.isArray(value)
                );

            })
            .slice(0, 4);

    }


    if (!features.length) {
        return null;
    }


    // =========================================================
    // ICONOS SVG
    // =========================================================

    const icons = {

        color: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                <path d="M12 2a10 10 0 1 0 10 10c0-1.1-.9-2-2-2h-3.5a1.5 1.5 0 0 1-1.5-1.5V7a5 5 0 0 0-5-5Z" />
            </svg>
        ),

        usbFront: (
            <svg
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
                <path d="M8 9h8" />
                <path d="M8 13h5" />
                <path d="M8 17h3" />
            </svg>
        ),

        sidePanel: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <rect
                    x="3"
                    y="4"
                    width="18"
                    height="16"
                    rx="2"
                />
                <path d="M9 4v16" />
                <path d="M9 8h12" />
            </svg>
        ),

        formFactor: (
            <svg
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
                <path d="M8 8h8v8H8z" />
            </svg>
        ),

        socket: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <rect
                    x="5"
                    y="5"
                    width="14"
                    height="14"
                    rx="2"
                />
                <path d="M9 9h6v6H9z" />
            </svg>
        ),

        cores: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <rect x="8" y="8" width="8" height="8" rx="1" />
            </svg>
        ),

        memory: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <rect x="3" y="6" width="18" height="12" rx="2" />
                <path d="M7 10h2" />
                <path d="M11 10h2" />
                <path d="M15 10h2" />
                <path d="M7 14h10" />
            </svg>
        ),

        interface: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <rect x="4" y="5" width="16" height="14" rx="2" />
                <path d="M8 9h8" />
                <path d="M8 13h5" />
            </svg>
        ),

        capacity: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <ellipse cx="12" cy="6" rx="7" ry="3" />
                <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
                <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
            </svg>
        ),

        resolution: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <rect x="3" y="4" width="18" height="13" rx="2" />
                <path d="M8 21h8" />
                <path d="M12 17v4" />
            </svg>
        ),

        refreshRate: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M20 11a8.1 8.1 0 0 0-15.5-2" />
                <path d="M4 5v4h4" />
                <path d="M4 13a8.1 8.1 0 0 0 15.5 2" />
                <path d="M20 19v-4h-4" />
            </svg>
        ),

        boostClock: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M13 2 3 14h9l-1 8 10-12h-9z" />
            </svg>
        ),

        type: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12h8" />
                <path d="M12 8v8" />
            </svg>
        )

    };


    // =========================================================
    // RENDER
    // =========================================================

    return (

        <div className="comparison-features">

            {features.map(key => {

                const value =
                    specifications[key];


                const formattedValue =
                    Array.isArray(value)
                        ? value.join(", ")
                        : typeof value === "boolean"
                            ? value
                                ? "Sí"
                                : "No"
                            : String(value);


                return (

                    <div
                        className="comparison-feature"
                        key={key}
                    >

                        <span className="comparison-feature-icon">

                            {icons[key] || (
                                <svg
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
                                        r="8"
                                    />
                                    <path d="M12 8v8" />
                                    <path d="M8 12h8" />
                                </svg>
                            )}

                        </span>


                        <span className="comparison-feature-value">

                            {formattedValue}

                        </span>

                    </div>

                );

            })}

        </div>

    );

}


export default ProductComparisonFeatures;