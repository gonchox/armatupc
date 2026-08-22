import {
    getSpecs,
    getNumber,
    normalize,
    toArray,
    createIssue
} from "./helpers";


// =========================================================
// CPU COOLER ↔ CASE
// =========================================================

export const checkCoolerCase = (
    cooler,
    pcCase
) => {

    if (
        !cooler ||
        !pcCase
    ) {
        return null;
    }


    const coolerSpecs =
        getSpecs(
            cooler
        );


    const caseSpecs =
        getSpecs(
            pcCase
        );


    // =====================================================
    // TIPO DE COOLER
    // =====================================================

    const coolerType =
        normalize(
            coolerSpecs.type
        );


    // =====================================================
    // AIO / REFRIGERACIÓN LÍQUIDA
    // =====================================================

    if (
        coolerType === "aio"
    ) {

        const radiatorSize =
            normalize(
                coolerSpecs.radiatorSize
            );


        const supportedRadiators =
            toArray(
                caseSpecs.radiatorSupport
            );


        /*
         * Si tenemos información del radiador
         * y de los radiadores soportados por
         * el case, realizamos la validación.
         */

        if (
            radiatorSize &&
            supportedRadiators.length > 0
        ) {

            const compatible =
                supportedRadiators.some(

                    (size) =>
                        normalize(
                            size
                        ) ===
                        radiatorSize

                );


            if (!compatible) {

                return createIssue(

                    [
                        "cooler",
                        "case"
                    ],

                    `El cooler utiliza un radiador de ${coolerSpecs.radiatorSize}, pero el case no soporta ese tamaño.`

                );

            }

        }


        /*
         * Un AIO se valida por el radiador.
         *
         * No debemos continuar hacia la validación
         * de altura del cooler de aire.
         */

        return null;

    }


    // =====================================================
    // COOLER DE AIRE
    // =====================================================

    const coolerHeight =
        getNumber(
            coolerSpecs.height
        );


    const maxCoolerHeight =
        getNumber(
            caseSpecs.maxCpuCoolerHeight
        );


    /*
     * Si falta alguno de los datos,
     * no podemos determinar incompatibilidad.
     */

    if (
        coolerHeight === null ||
        maxCoolerHeight === null
    ) {

        return null;

    }


    // =====================================================
    // VALIDAR ALTURA
    // =====================================================

    if (
        coolerHeight >
        maxCoolerHeight
    ) {

        return createIssue(

            [
                "cooler",
                "case"
            ],

            `El cooler mide ${coolerSpecs.height}, pero el case admite coolers de hasta ${caseSpecs.maxCpuCoolerHeight}.`

        );

    }


    return null;

};