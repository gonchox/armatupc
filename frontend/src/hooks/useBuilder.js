import {
    useEffect,
    useRef,
    useState
} from "react";

import {
    useLocation,
    useNavigate
} from "react-router-dom";


import {
    getProductPrice
} from "../utils/builder/productHelpers";


import {
    getSavedBuild,
    saveBuild
} from "../utils/builder/buildStorage";


import {
    allComponents
} from "../config/builderComponents";


// =========================================================
// ESTADO INICIAL
// =========================================================

const emptyBuild = {

    // =====================================================
    // COMPONENTES ÚNICOS
    // =====================================================

    cpu: null,
    cooler: null,
    motherboard: null,
    gpu: null,
    case: null,
    psu: null,


    // =====================================================
    // COMPONENTES MÚLTIPLES
    // =====================================================

    memory: [],
    storage: [],


    // =====================================================
    // COMPONENTES OPCIONALES
    // =====================================================

    monitor: null,
    keyboard: null,
    mouse: null,
    ups: null

};


// =========================================================
// NORMALIZAR BUILD
// =========================================================

const normalizeBuild = (
    savedBuild
) => {

    if (!savedBuild) {

        return {
            ...emptyBuild
        };

    }


    const normalized = {

        ...emptyBuild,

        ...savedBuild

    };


    // =====================================================
    // NORMALIZAR COMPONENTES MÚLTIPLES
    // =====================================================

    [
        "memory",
        "storage"
    ].forEach(
        key => {

            const value =
                normalized[key];


            // -------------------------------------------------
            // COMPATIBILIDAD CON BUILDS ANTIGUAS
            // -------------------------------------------------

            if (
                value &&
                !Array.isArray(value)
            ) {

                normalized[key] = [

                    {
                        ...value
                    }

                ];

            }


            // -------------------------------------------------
            // ASEGURAR ARRAY
            // -------------------------------------------------

            if (
                !Array.isArray(
                    normalized[key]
                )
            ) {

                normalized[key] = [];

            }

        }
    );


    // =====================================================
    // GPU
    // =====================================================

    /*
     * La GPU ahora es un componente único.
     *
     * Si existe una build antigua donde GPU
     * quedó guardada como array, recuperamos
     * solamente el primer producto.
     */

    if (
        Array.isArray(
            normalized.gpu
        )
    ) {

        normalized.gpu =
            normalized.gpu.length > 0

                ? normalized.gpu[0]

                : null;

    }


    return normalized;

};


// =========================================================
// HOOK PRINCIPAL
// =========================================================

export const useBuilder = () => {

    const navigate =
        useNavigate();


    const location =
        useLocation();


    // =====================================================
    // EVITAR DOBLE PROCESAMIENTO
    // =====================================================

    const processedLocationKey =
        useRef(null);


    // =====================================================
    // BUILD
    // =====================================================

    const [
        build,
        setBuild
    ] = useState(
        () =>
            normalizeBuild(
                getSavedBuild()
            )
    );


    // =====================================================
    // GUARDAR AUTOMÁTICAMENTE
    // =====================================================

    useEffect(() => {

        try {

            saveBuild(
                build
            );

        } catch (error) {

            console.error(
                "Error guardando build:",
                error
            );

        }

    }, [build]);


    // =====================================================
    // RECIBIR PRODUCTO DEL SELECTOR
    // =====================================================

    useEffect(() => {

        const selectedProduct =
            location.state?.selectedProduct;


        const componentType =
            location.state?.componentType;


        // =================================================
        // NO HAY PRODUCTO
        // =================================================

        if (
            !selectedProduct ||
            !componentType
        ) {

            return;

        }


        // =================================================
        // EVITAR DOBLE EJECUCIÓN
        // =================================================

        const currentLocationKey =
            location.key;


        if (
            processedLocationKey.current ===
            currentLocationKey
        ) {

            console.log(
                "Selección ya procesada. Ignorando duplicado."
            );

            return;

        }


        processedLocationKey.current =
            currentLocationKey;


        // =================================================
        // BUSCAR COMPONENTE
        // =================================================

        const component =
            allComponents.find(
                item =>
                    item.selectorType ===
                    componentType
            );


        if (!component) {

            console.error(
                "No se encontró componente para:",
                componentType
            );

            return;

        }


        // =================================================
        // NORMALIZAR PRECIO
        // =================================================

        const normalizedPrice =
            getProductPrice(
                selectedProduct
            );


        // =================================================
        // PRODUCTO FINAL
        // =================================================

        const productToSave = {

            ...selectedProduct,

            price:
                normalizedPrice

        };


        // =================================================
        // AGREGAR AL BUILD
        // =================================================

        setBuild(
            current => {

                // =================================================
                // COMPONENTE MÚLTIPLE
                // =================================================

                if (
                    component.multiple === true
                ) {

                    const currentItems =
                        Array.isArray(
                            current[
                            component.key
                            ]
                        )

                            ? current[
                            component.key
                            ]

                            : [];


                    /*
                     * RAM y Storage:
                     *
                     * Cada selección representa
                     * un componente independiente.
                     *
                     * No utilizamos quantity.
                     *
                     * No incrementamos automáticamente
                     * ningún producto existente.
                     */

                    return {

                        ...current,

                        [component.key]: [

                            ...currentItems,

                            productToSave

                        ]

                    };

                }


                // =================================================
                // COMPONENTE ÚNICO
                // =================================================

                /*
                 * CPU, Cooler, Motherboard,
                 * GPU, Case, PSU, etc.
                 *
                 * Siempre existe solamente
                 * un producto seleccionado.
                 */

                return {

                    ...current,

                    [component.key]:
                        productToSave

                };

            }
        );


        // =================================================
        // LIMPIAR LOCATION STATE
        // =================================================

        navigate(
            "/builder",
            {
                replace: true,
                state: null
            }
        );


    }, [
        location.key,
        location.state,
        navigate
    ]);


    // =====================================================
    // SELECCIONAR COMPONENTE
    // =====================================================

    const handleSelect =
        component => {

            // -------------------------------------------------
            // Guardar antes de salir
            // -------------------------------------------------

            saveBuild(
                build
            );


            // -------------------------------------------------
            // Ir al selector
            // -------------------------------------------------

            navigate(
                `/builder/seleccionar/${component.selectorType}`,
                {

                    state: {

                        build,

                        componentType:
                            component.selectorType,

                        componentKey:
                            component.key

                    }

                }
            );

        };


    // =====================================================
    // ELIMINAR COMPONENTE
    // =====================================================

    const handleRemove =
        (
            key,
            itemIndex = null
        ) => {

            setBuild(
                current => {

                    // =================================================
                    // COMPONENTE MÚLTIPLE
                    // =================================================

                    if (
                        itemIndex !== null &&
                        Array.isArray(
                            current[key]
                        )
                    ) {

                        const updatedProducts =
                            current[key].filter(
                                (
                                    _product,
                                    index
                                ) =>
                                    index !== itemIndex
                            );


                        return {

                            ...current,

                            [key]:
                                updatedProducts

                        };

                    }


                    // =================================================
                    // COMPONENTE ÚNICO
                    // =================================================

                    return {

                        ...current,

                        [key]:
                            null

                    };

                }
            );

        };


    // =====================================================
    // RETURN
    // =====================================================

    return {

        build,

        setBuild,

        handleSelect,

        handleRemove

    };

};


export default useBuilder;