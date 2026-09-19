// =========================================================
// USE BUILDER
// =========================================================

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
    // COMPONENTES MÚLTIPLES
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
    // EVITAR PROCESAR LA MISMA NAVEGACIÓN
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

    useEffect(
        () => {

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

        },
        [
            build
        ]
    );


    // =====================================================
    // SINCRONIZAR CAMBIOS DEL STORAGE
    // =====================================================

    useEffect(
        () => {

            const handleBuildUpdated =
                () => {

                    const savedBuild =
                        getSavedBuild();


                    const normalizedBuild =
                        normalizeBuild(
                            savedBuild
                        );


                    setBuild(
                        currentBuild => {

                            if (
                                JSON.stringify(
                                    currentBuild
                                ) ===
                                JSON.stringify(
                                    normalizedBuild
                                )
                            ) {

                                return currentBuild;

                            }


                            return normalizedBuild;

                        }
                    );

                };


            window.addEventListener(
                "armatupc-build-updated",
                handleBuildUpdated
            );


            return () => {

                window.removeEventListener(
                    "armatupc-build-updated",
                    handleBuildUpdated
                );

            };

        },
        []
    );


    // =====================================================
    // RECIBIR PRODUCTO DEL SELECTOR
    // =====================================================

    useEffect(
        () => {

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


            console.log(
                "========================================"
            );


            console.log(
                "PRODUCTO RECIBIDO DEL SELECTOR:",
                selectedProduct
            );


            console.log(
                "TIPO DE COMPONENTE:",
                componentType
            );


            // =================================================
            // EVITAR PROCESAR LA MISMA LOCATION
            // =================================================

            const currentLocationKey =
                location.key;


            if (
                processedLocationKey.current ===
                currentLocationKey
            ) {

                console.log(
                    "Selección ya procesada por location.key."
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


            console.log(
                "COMPONENTE ENCONTRADO:",
                component
            );


            // =================================================
            // PRECIO
            // =================================================

            const normalizedPrice =
                getProductPrice(
                    selectedProduct
                );


            console.log(
                "PRECIO DETECTADO:",
                normalizedPrice
            );


            // =================================================
            // PRODUCTO FINAL
            // =================================================

            const productToSave = {

                ...selectedProduct,

                price:
                    normalizedPrice

            };


            console.log(
                "PRODUCTO FINAL:",
                productToSave
            );


            // =================================================
            // ACTUALIZAR BUILD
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


                        // =================================================
                        // AGREGAR SIEMPRE UN NUEVO ELEMENTO
                        // =================================================
                        //
                        // IMPORTANTE:
                        //
                        // No comprobamos si el producto ya existe.
                        //
                        // Esto permite:
                        //
                        // RAM 2x16
                        // RAM 2x16
                        // RAM 2x16
                        //
                        // como 3 kits independientes.
                        // =================================================

                        const updatedBuild = {

                            ...current,

                            [
                                component.key
                            ]: [

                                    ...currentItems,

                                    productToSave

                                ]

                        };


                        console.log(
                            "BUILD ACTUALIZADO:",
                            updatedBuild
                        );


                        return updatedBuild;

                    }


                    // =================================================
                    // COMPONENTE ÚNICO
                    // =================================================

                    const updatedBuild = {

                        ...current,

                        [
                            component.key
                        ]:
                            productToSave

                    };


                    console.log(
                        "BUILD ACTUALIZADO:",
                        updatedBuild
                    );


                    return updatedBuild;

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

        },
        [
            location.key,
            location.state,
            navigate
        ]
    );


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
                                    index !==
                                    itemIndex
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
    // LIMPIAR BUILD
    // =====================================================

    const handleClear = () => {

        setBuild({
            ...emptyBuild
        });

    };


    // =====================================================
    // RETURN
    // =====================================================

    return {

        build,

        setBuild,

        handleSelect,

        handleRemove,

        handleClear

    };

};


export default useBuilder;