import {
    getSpecs,
    getNumber,
    normalize,
    createIssue
} from "./helpers";


import {
    calculatePowerConsumption,
    getPsuWattage
} from "../powerConsumption";


// =========================================================
// GPU ↔ PSU — POTENCIA RECOMENDADA
// =========================================================

export const checkGpuPsuPower = (
    gpu,
    psu
) => {

    if (
        !gpu ||
        !psu
    ) {
        return null;
    }


    const gpuSpecs =
        getSpecs(gpu);


    const psuSpecs =
        getSpecs(psu);


    const recommendedPSU =
        getNumber(
            gpuSpecs.recommendedPSU
        );


    const psuWattage =
        getNumber(
            psuSpecs.wattage
        );


    if (
        recommendedPSU === null ||
        psuWattage === null
    ) {
        return null;
    }


    if (
        psuWattage <
        recommendedPSU
    ) {

        return createIssue(

            ["gpu", "psu"],

            `La GPU recomienda una fuente de al menos ${gpuSpecs.recommendedPSU}, pero la fuente seleccionada es de ${psuSpecs.wattage}.`

        );

    }


    return null;

};


// =========================================================
// NORMALIZAR CONECTOR
// =========================================================

const normalizePowerConnector = (
    value
) => {

    const text =
        normalize(value);


    /*
     * 12V-2x6 y 12VHPWR pertenecen
     * a la familia de conectores de 16 pines.
     */

    if (
        text.includes("12v-2x6") ||
        text.includes("12v2x6") ||
        text.includes("12vhpwr")
    ) {

        return "16-pin";

    }


    if (
        text.includes("16-pin") ||
        text.includes("16 pin")
    ) {

        return "16-pin";

    }


    /*
     * 6+2-pin equivale al formato
     * tradicional de alimentación PCIe
     * de 8 pines.
     */

    if (
        text.includes("8-pin") ||
        text.includes("8 pin") ||
        text.includes("6+2") ||
        text.includes("6 + 2")
    ) {

        return "8-pin";

    }


    if (
        text.includes("6-pin") ||
        text.includes("6 pin")
    ) {

        return "6-pin";

    }


    return null;

};


// =========================================================
// OBTENER CONECTORES DE LA PSU
// =========================================================

const getPowerConnectors = (
    value
) => {

    const result = {

        "16-pin": 0,

        "8-pin": 0,

        "6-pin": 0

    };


    if (!value) {

        return result;

    }


    const text =
        String(value)
            .toLowerCase();


    // =====================================================
    // 16 PIN
    // =====================================================

    const sixteenPin =
        text.match(
            /(\d+)\s*x?\s*(?:16-pin|16 pin|12v-2x6|12v2x6|12vhpwr)/i
        );


    if (sixteenPin) {

        result["16-pin"] =
            Number(
                sixteenPin[1]
            );

    }


    // =====================================================
    // 8 PIN / 6+2
    // =====================================================

    const eightPin =
        text.match(
            /(\d+)\s*x?\s*(?:6\+2-pin|6\+2|8-pin|8 pin)/i
        );


    if (eightPin) {

        result["8-pin"] =
            Number(
                eightPin[1]
            );

    }


    // =====================================================
    // 6 PIN
    // =====================================================

    const sixPin =
        text.match(
            /(\d+)\s*x?\s*(?:6-pin|6 pin)/i
        );


    if (sixPin) {

        result["6-pin"] =
            Number(
                sixPin[1]
            );

    }


    return result;

};


// =========================================================
// GPU ↔ PSU — CONECTOR
// =========================================================

export const checkGpuPsuConnector = (
    gpu,
    psu
) => {

    if (
        !gpu ||
        !psu
    ) {
        return null;
    }


    const gpuSpecs =
        getSpecs(gpu);


    const psuSpecs =
        getSpecs(psu);


    const gpuConnector =
        normalizePowerConnector(
            gpuSpecs.powerConnector
        );


    /*
     * Si la GPU no declara el conector,
     * no podemos determinar incompatibilidad.
     */

    if (!gpuConnector) {

        return null;

    }


    const psuConnectors =
        getPowerConnectors(
            psuSpecs.gpuConnector
        );


    // =====================================================
    // GPU — 16 PIN
    // =====================================================

    if (
        gpuConnector === "16-pin"
    ) {

        if (
            psuConnectors["16-pin"] < 1
        ) {

            return createIssue(

                ["gpu", "psu"],

                `La GPU requiere un conector de alimentación de 16 pines (${gpuSpecs.powerConnector}), pero la fuente no declara un conector compatible.`

            );

        }

    }


    // =====================================================
    // GPU — 8 PIN
    // =====================================================

    if (
        gpuConnector === "8-pin"
    ) {

        if (
            psuConnectors["8-pin"] < 1
        ) {

            return createIssue(

                ["gpu", "psu"],

                `La GPU requiere un conector de alimentación de 8 pines, pero la fuente no declara un conector compatible.`

            );

        }

    }


    // =====================================================
    // GPU — 6 PIN
    // =====================================================

    if (
        gpuConnector === "6-pin"
    ) {

        /*
         * Un conector 8-pin / 6+2 puede utilizarse
         * como alimentación de una GPU de 6 pines.
         */

        if (
            psuConnectors["6-pin"] < 1 &&
            psuConnectors["8-pin"] < 1
        ) {

            return createIssue(

                ["gpu", "psu"],

                `La GPU requiere un conector de alimentación de 6 pines, pero la fuente no declara un conector compatible.`

            );

        }

    }


    return null;

};


// =========================================================
// BUILD ↔ PSU — CONSUMO TOTAL
// =========================================================

export const checkBuildPsuPower = (
    build
) => {

    if (
        !build ||
        !build.psu
    ) {

        return null;

    }


    const consumption =
        calculatePowerConsumption(
            build
        );


    const psuWattage =
        getPsuWattage(
            build.psu
        );


    if (
        !psuWattage
    ) {

        return null;

    }


    // =====================================================
    // VALIDACIÓN
    // =====================================================

    if (
        consumption >
        psuWattage
    ) {

        return createIssue(

            ["psu"],

            `El consumo estimado del equipo es de ${consumption}W, pero la fuente seleccionada es de ${psuWattage}W.`

        );

    }


    return null;

};


// =========================================================
// BUILD ↔ PSU — MARGEN DE SEGURIDAD
// =========================================================

export const checkBuildPsuMargin = (
    build
) => {

    if (
        !build ||
        !build.psu
    ) {

        return null;

    }


    const consumption =
        calculatePowerConsumption(
            build
        );


    const psuWattage =
        getPsuWattage(
            build.psu
        );


    if (
        !psuWattage ||
        consumption <= 0
    ) {

        return null;

    }


    // =====================================================
    // FUENTE INSUFICIENTE
    // =====================================================

    if (
        consumption >
        psuWattage
    ) {

        /*
         * Esta situación ya es manejada
         * por checkBuildPsuPower().
         *
         * No generamos una segunda alerta.
         */

        return null;

    }


    // =====================================================
    // CALCULAR MARGEN
    // =====================================================

    const margin =
        psuWattage -
        consumption;


    const marginPercentage =
        (
            margin /
            psuWattage
        ) * 100;


    // =====================================================
    // MARGEN BAJO
    // =====================================================

    if (
        marginPercentage < 20
    ) {

        return createIssue(

            ["psu"],

            `La fuente tiene un margen de potencia reducido: ${margin}W disponibles (${Math.round(marginPercentage)}% de margen). Se recomienda contar con mayor margen para el equipo.`,

            "warning"

        );

    }


    return null;

};


// =========================================================
// EXPORT DEFAULT
// =========================================================

export default {

    checkGpuPsuPower,

    checkGpuPsuConnector,

    checkBuildPsuPower,

    checkBuildPsuMargin

};