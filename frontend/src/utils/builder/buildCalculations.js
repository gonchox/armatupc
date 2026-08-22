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


    const mainTotal =
        mainComponents.reduce(
            (total, component) => {

                const product =
                    build[component.key];


                if (!product) {
                    return total;
                }


                return (
                    total +
                    getProductPrice(product)
                );

            },
            0
        );


    const optionalTotal =
        optionalComponents.reduce(
            (total, component) => {

                const product =
                    build[component.key];


                if (!product) {
                    return total;
                }


                return (
                    total +
                    getProductPrice(product)
                );

            },
            0
        );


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
        (total, component) => {

            const product =
                build[component.key];


            if (!product) {
                return total;
            }


            return (
                total +
                getProductPrice(product)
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
        (total, component) => {

            const product =
                build[component.key];


            if (!product) {
                return total;
            }


            return (
                total +
                getProductPrice(product)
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


    return mainComponents.filter(
        (component) =>
            Boolean(
                build[component.key]
            )
    ).length;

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


    const consumption =
        calculatePowerConsumption(
            build
        );


    const psuWattage =
        getPsuWattage(
            build.psu
        );


    const psuMargin =
        getPsuMargin(
            build
        );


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
// RESUMEN COMPLETO DE CÁLCULOS
// =========================================================

export const calculateBuildSummary = (
    build,
    mainComponents = [],
    optionalComponents = []
) => {

    const mainTotal =
        calculateMainTotal(
            build,
            mainComponents
        );


    const optionalTotal =
        calculateOptionalTotal(
            build,
            optionalComponents
        );


    const total =
        mainTotal +
        optionalTotal;


    const selectedMainCount =
        getSelectedMainCount(
            build,
            mainComponents
        );


    const power =
        getBuildPowerData(
            build
        );


    return {

        mainTotal,

        optionalTotal,

        total,

        selectedMainCount,

        power

    };

};