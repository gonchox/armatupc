// =========================================================
// BUILD CALCULATIONS
// =========================================================

import {
    getProductPrice
} from "./productHelpers";

import {
    calculatePowerConsumption,
    getPsuWattage,
    getPsuMargin,
    hasEnoughPsuPower
} from "../powerConsumption";


// =========================================================
// PRECIO DE UN PRODUCTO
// =========================================================

const getItemPrice =
    product => {

        if (!product) {

            return 0;

        }


        return getProductPrice(
            product
        );

    };


// =========================================================
// TOTAL DE UN COMPONENTE
// =========================================================

const calculateComponentTotal =
    (
        build,
        component
    ) => {

        const value =
            build?.[
            component.key
            ];


        // =====================================================
        // NO SELECCIONADO
        // =====================================================

        if (!value) {

            return 0;

        }


        // =====================================================
        // COMPONENTE MÚLTIPLE
        // =====================================================

        if (
            Array.isArray(value)
        ) {

            return value.reduce(
                (
                    total,
                    product
                ) => {

                    return (
                        total +
                        getItemPrice(
                            product
                        )
                    );

                },
                0
            );

        }


        // =====================================================
        // COMPONENTE ÚNICO
        // =====================================================

        return getItemPrice(
            value
        );

    };


// =========================================================
// TOTAL DE COMPONENTES
// =========================================================

export const calculateBuildTotal = (
    build,
    mainComponents = [],
    optionalComponents = []
) => {

    if (!build) {

        return 0;

    }


    // =====================================================
    // COMPONENTES PRINCIPALES
    // =====================================================

    const mainTotal =
        mainComponents.reduce(
            (
                total,
                component
            ) => {

                return (
                    total +
                    calculateComponentTotal(
                        build,
                        component
                    )
                );

            },
            0
        );


    // =====================================================
    // COMPONENTES OPCIONALES
    // =====================================================

    const optionalTotal =
        optionalComponents.reduce(
            (
                total,
                component
            ) => {

                return (
                    total +
                    calculateComponentTotal(
                        build,
                        component
                    )
                );

            },
            0
        );


    // =====================================================
    // TOTAL
    // =====================================================

    return (
        mainTotal +
        optionalTotal
    );

};


// =========================================================
// TOTAL COMPONENTES PRINCIPALES
// =========================================================

export const calculateMainTotal = (
    build,
    mainComponents = []
) => {

    if (!build) {

        return 0;

    }


    return mainComponents.reduce(
        (
            total,
            component
        ) => {

            return (
                total +
                calculateComponentTotal(
                    build,
                    component
                )
            );

        },
        0
    );

};


// =========================================================
// TOTAL COMPONENTES OPCIONALES
// =========================================================

export const calculateOptionalTotal = (
    build,
    optionalComponents = []
) => {

    if (!build) {

        return 0;

    }


    return optionalComponents.reduce(
        (
            total,
            component
        ) => {

            return (
                total +
                calculateComponentTotal(
                    build,
                    component
                )
            );

        },
        0
    );

};


// =========================================================
// CANTIDAD DE COMPONENTES PRINCIPALES
// =========================================================

export const getSelectedMainCount = (
    build,
    mainComponents = []
) => {

    if (!build) {

        return 0;

    }


    /*
     * IMPORTANTE:
     *
     * Aquí NO contamos cada producto.
     *
     * RAM 1 + RAM 2 = 1 componente principal.
     *
     * Storage 1 + Storage 2 = 1 componente principal.
     *
     * GPU 1 + GPU 2 = 1 componente principal.
     *
     * Esto mantiene el indicador:
     *
     * 6/8 componentes
     *
     * en lugar de:
     *
     * 9/8 componentes
     */

    return mainComponents.reduce(
        (
            count,
            component
        ) => {

            const value =
                build[
                component.key
                ];


            // -------------------------------------------------
            // No seleccionado
            // -------------------------------------------------

            if (!value) {

                return count;

            }


            // -------------------------------------------------
            // Array
            // -------------------------------------------------

            if (
                Array.isArray(value)
            ) {

                return (
                    count +
                    (
                        value.length > 0
                            ? 1
                            : 0
                    )
                );

            }


            // -------------------------------------------------
            // Componente único
            // -------------------------------------------------

            return count + 1;

        },
        0
    );

};


// =========================================================
// DATOS DE CONSUMO
// =========================================================

export const getBuildPowerData = (
    build
) => {

    if (!build) {

        return {

            consumption: 0,

            psuWattage: 0,

            psuMargin: null,

            hasEnoughPower: null

        };

    }


    // =====================================================
    // CONSUMO
    // =====================================================

    const consumption =
        calculatePowerConsumption(
            build
        );


    // =====================================================
    // POTENCIA PSU
    // =====================================================

    const psuWattage =
        getPsuWattage(
            build.psu
        );


    // =====================================================
    // MARGEN PSU
    // =====================================================

    const psuMargin =
        getPsuMargin(
            build
        );


    // =====================================================
    // POTENCIA SUFICIENTE
    // =====================================================

    const hasEnoughPower =
        hasEnoughPsuPower(
            build
        );


    return {

        consumption,

        psuWattage,

        psuMargin,

        hasEnoughPower

    };

};


// =========================================================
// RESUMEN COMPLETO
// =========================================================

export const calculateBuildSummary = (
    build,
    mainComponents = [],
    optionalComponents = []
) => {

    // =====================================================
    // TOTAL PRINCIPAL
    // =====================================================

    const mainTotal =
        calculateMainTotal(
            build,
            mainComponents
        );


    // =====================================================
    // TOTAL OPCIONAL
    // =====================================================

    const optionalTotal =
        calculateOptionalTotal(
            build,
            optionalComponents
        );


    // =====================================================
    // TOTAL GENERAL
    // =====================================================

    const total =
        mainTotal +
        optionalTotal;


    // =====================================================
    // COMPONENTES SELECCIONADOS
    // =====================================================

    const selectedMainCount =
        getSelectedMainCount(
            build,
            mainComponents
        );


    // =====================================================
    // CONSUMO / PSU
    // =====================================================

    const power =
        getBuildPowerData(
            build
        );


    // =====================================================
    // RESULTADO
    // =====================================================

    return {

        mainTotal,

        optionalTotal,

        total,

        selectedMainCount,

        power

    };

};