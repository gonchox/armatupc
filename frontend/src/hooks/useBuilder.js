import {
    useEffect,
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

    // Componentes principales
    cpu: null,
    cooler: null,
    motherboard: null,
    memory: null,
    storage: null,
    gpu: null,
    case: null,
    psu: null,

    // Componentes opcionales
    monitor: null,
    keyboard: null,
    mouse: null,
    ups: null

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
    // BUILD
    // =====================================================

    const [build, setBuild] =
        useState(
            getSavedBuild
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


        if (
            !selectedProduct ||
            !componentType
        ) {

            return;

        }


        // =================================================
        // BUSCAR COMPONENTE
        // =================================================

        const component =
            allComponents.find(
                (item) =>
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
            (current) => ({

                ...emptyBuild,

                ...current,

                [component.key]:
                    productToSave

            })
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
        location.state,
        navigate
    ]);


    // =====================================================
    // SELECCIONAR COMPONENTE
    // =====================================================

    const handleSelect =
        (component) => {

            // Guardar antes de salir
            saveBuild(
                build
            );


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
        (key) => {

            setBuild(
                (current) => ({

                    ...current,

                    [key]:
                        null

                })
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