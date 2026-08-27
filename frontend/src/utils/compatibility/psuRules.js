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
// UTILIDADES
// =========================================================

/**
 * Convierte un componente en array.
 *
 * Permite trabajar tanto con:
 *
 * gpu
 *
 * como:
 *
 * [gpu1, gpu2]
 */
const toArray = (
    value
) => {

    if (
        value === null ||
        value === undefined
    ) {

        return [];

    }


    return Array.isArray(value)
        ? value
        : [value];

};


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


    const gpus =
        toArray(
            gpu
        );


    if (
        gpus.length === 0
    ) {

        return null;

    }


    const psuSpecs =
        getSpecs(
            psu
        );


    const psuWattage =
        getNumber(
            psuSpecs.wattage
        );


    if (
        psuWattage === null
    ) {

        return null;

    }


    // =====================================================
    // SUMAR POTENCIA RECOMENDADA
    // =====================================================

    let totalRecommendedPSU = 0;


    let gpuWithoutRecommendation =
        false;


    gpus.forEach(
        (
            currentGpu
        ) => {

            const gpuSpecs =
                getSpecs(
                    currentGpu
                );


            const recommendedPSU =
                getNumber(
                    gpuSpecs.recommendedPSU
                );


            if (
                recommendedPSU !== null
            ) {

                totalRecommendedPSU +=
                    recommendedPSU;

            } else {

                gpuWithoutRecommendation =
                    true;

            }

        }
    );


    /*
     * Si alguna GPU no tiene información
     * de recommendedPSU, no generamos una
     * incompatibilidad basándonos en datos
     * incompletos.
     */

    if (
        gpuWithoutRecommendation
    ) {

        return null;

    }


    // =====================================================
    // VALIDAR
    // =====================================================

    if (
        psuWattage <
        totalRecommendedPSU
    ) {

        const gpuText =
            gpus.length === 1
                ? `La GPU recomienda una fuente de al menos ${totalRecommendedPSU}W`
                : `Las ${gpus.length} GPUs seleccionadas recomiendan en conjunto una fuente de al menos ${totalRecommendedPSU}W`;


        return createIssue(

            [
                "gpu",
                "psu"
            ],

            `${gpuText}, pero la fuente seleccionada es de ${psuSpecs.wattage}.`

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
        normalize(
            value
        );


    /*
     * 12V-2x6 y 12VHPWR pertenecen
     * a la familia de conectores de
     * 16 pines.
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
     * tradicional PCIe de 8 pines.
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


    if (
        sixteenPin
    ) {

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


    if (
        eightPin
    ) {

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


    if (
        sixPin
    ) {

        result["6-pin"] =
            Number(
                sixPin[1]
            );

    }


    return result;

};


// =========================================================
// GPU ↔ PSU — CONECTORES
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


    const gpus =
        toArray(
            gpu
        );


    if (
        gpus.length === 0
    ) {

        return null;

    }


    const psuSpecs =
        getSpecs(
            psu
        );


    const psuConnectors =
        getPowerConnectors(
            psuSpecs.gpuConnector
        );


    // =====================================================
    // CONTADORES DE CONECTORES NECESARIOS
    // =====================================================

    let required16Pin = 0;

    let required8Pin = 0;

    let required6Pin = 0;


    let hasUnknownConnector =
        false;


    gpus.forEach(
        (
            currentGpu
        ) => {

            const gpuSpecs =
                getSpecs(
                    currentGpu
                );


            const gpuConnector =
                normalizePowerConnector(
                    gpuSpecs.powerConnector
                );


            /*
             * Si la GPU no declara conector,
             * no podemos validar ese producto.
             */

            if (
                !gpuConnector
            ) {

                hasUnknownConnector =
                    true;

                return;

            }


            if (
                gpuConnector ===
                "16-pin"
            ) {

                required16Pin++;

            }


            if (
                gpuConnector ===
                "8-pin"
            ) {

                required8Pin++;

            }


            if (
                gpuConnector ===
                "6-pin"
            ) {

                required6Pin++;

            }

        }
    );


    /*
     * Si alguna GPU no declara conector,
     * no generamos una incompatibilidad
     * por información incompleta.
     */

    if (
        hasUnknownConnector
    ) {

        return null;

    }


    // =====================================================
    // VALIDAR 16 PIN
    // =====================================================

    if (
        required16Pin >
        psuConnectors["16-pin"]
    ) {

        return createIssue(

            [
                "gpu",
                "psu"
            ],

            `La configuración requiere ${required16Pin} conector(es) de 16 pines para las GPUs seleccionadas, pero la fuente solo declara ${psuConnectors["16-pin"]}.`

        );

    }


    // =====================================================
    // VALIDAR 8 PIN
    // =====================================================

    if (
        required8Pin >
        psuConnectors["8-pin"]
    ) {

        return createIssue(

            [
                "gpu",
                "psu"
            ],

            `La configuración requiere ${required8Pin} conector(es) de 8 pines para las GPUs seleccionadas, pero la fuente solo declara ${psuConnectors["8-pin"]}.`

        );

    }


    // =====================================================
    // VALIDAR 6 PIN
    // =====================================================

    /*
     * Un conector 8-pin / 6+2 puede utilizarse
     * para alimentar una GPU que requiere
     * un conector de 6 pines.
     */

    const availableFor6Pin =
        psuConnectors["6-pin"] +
        psuConnectors["8-pin"];


    if (
        required6Pin >
        availableFor6Pin
    ) {

        return createIssue(

            [
                "gpu",
                "psu"
            ],

            `La configuración requiere ${required6Pin} conector(es) de 6 pines para las GPUs seleccionadas, pero la fuente no declara suficientes conectores compatibles.`

        );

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

            [
                "psu"
            ],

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
        marginPercentage <
        20
    ) {

        return createIssue(

            [
                "psu"
            ],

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