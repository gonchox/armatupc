// src/utils/compatibility.js


/* =========================================================
   UTILIDADES
========================================================= */


/**
 * Obtiene las specifications de un producto.
 */
const getSpecs = (product) => {

    return product?.specifications || {};

};


/**
 * Convierte un valor como:
 *
 * "750W"
 * "750 W"
 * "338 mm"
 * "165 mm"
 * "250 W"
 *
 * en número.
 */
const getNumber = (value) => {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return null;
    }


    if (typeof value === "number") {
        return value;
    }


    const match = String(value)
        .replace(",", ".")
        .match(/-?\d+(\.\d+)?/);


    return match
        ? Number(match[0])
        : null;

};


/**
 * Normaliza texto para comparaciones.
 *
 * Ejemplo:
 *
 * "AM5"       → "am5"
 * "Micro-ATX" → "micro-atx"
 * "DDR5"      → "ddr5"
 */
const normalize = (value) => {

    if (
        value === null ||
        value === undefined
    ) {
        return "";
    }


    return String(value)
        .trim()
        .toLowerCase();

};


/**
 * Convierte un valor a array.
 *
 * Permite trabajar tanto con:
 *
 * "AM5"
 *
 * como:
 *
 * ["AM5", "AM4"]
 */
const toArray = (value) => {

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


/**
 * Comprueba si un valor está dentro de un array
 * ignorando mayúsculas/minúsculas.
 */
const arrayIncludesNormalized = (
    array,
    value
) => {

    const normalizedValue =
        normalize(value);


    return toArray(array).some(
        (item) =>
            normalize(item) ===
            normalizedValue
    );

};


/**
 * Extrae la cantidad de GB de una cadena.
 *
 * Ejemplos:
 *
 * "12 GB GDDR7" → 12
 * "16GB"        → 16
 */
const getGB = (value) => {

    if (!value) {
        return null;
    }


    const match =
        String(value)
            .match(/(\d+(?:\.\d+)?)\s*gb/i);


    return match
        ? Number(match[1])
        : null;

};


/* =========================================================
   RESULTADOS
========================================================= */


/**
 * Crea un problema de compatibilidad.
 */
const createIssue = (
    components,
    message
) => {

    return {

        components,

        message

    };

};


/**
 * Resultado vacío.
 */
const emptyResult = () => {

    return {

        compatible: true,

        issues: []

    };

};


/* =========================================================
   CPU ↔ MOTHERBOARD
========================================================= */

const checkCpuMotherboard = (
    cpu,
    motherboard
) => {

    if (
        !cpu ||
        !motherboard
    ) {
        return null;
    }


    const cpuSpecs =
        getSpecs(cpu);


    const motherboardSpecs =
        getSpecs(motherboard);


    const cpuSocket =
        normalize(
            cpuSpecs.socket
        );


    const motherboardSocket =
        normalize(
            motherboardSpecs.socket
        );


    if (
        !cpuSocket ||
        !motherboardSocket
    ) {
        return null;
    }


    if (
        cpuSocket !==
        motherboardSocket
    ) {

        return createIssue(

            ["cpu", "motherboard"],

            `El CPU utiliza socket ${cpuSpecs.socket}, pero la motherboard utiliza ${motherboardSpecs.socket}.`

        );

    }


    return null;

};


/* =========================================================
   MOTHERBOARD ↔ RAM
========================================================= */

const checkMotherboardRam = (
    motherboard,
    memory
) => {

    if (
        !motherboard ||
        !memory
    ) {
        return null;
    }


    const motherboardSpecs =
        getSpecs(motherboard);


    const memorySpecs =
        getSpecs(memory);


    const motherboardMemoryType =
        normalize(
            motherboardSpecs.memoryType
        );


    const ramType =
        normalize(
            memorySpecs.type
        );


    if (
        !motherboardMemoryType ||
        !ramType
    ) {
        return null;
    }


    if (
        motherboardMemoryType !==
        ramType
    ) {

        return createIssue(

            ["motherboard", "memory"],

            `La motherboard utiliza ${motherboardSpecs.memoryType}, pero la memoria seleccionada es ${memorySpecs.type}.`

        );

    }


    return null;

};


/* =========================================================
   MOTHERBOARD ↔ CASE
========================================================= */

const checkMotherboardCase = (
    motherboard,
    pcCase
) => {

    if (
        !motherboard ||
        !pcCase
    ) {
        return null;
    }


    const motherboardSpecs =
        getSpecs(motherboard);


    const caseSpecs =
        getSpecs(pcCase);


    const motherboardFormFactor =
        normalize(
            motherboardSpecs.formFactor
        );


    const supportedFormFactors =
        toArray(
            caseSpecs.formFactor
        );


    if (
        !motherboardFormFactor ||
        supportedFormFactors.length === 0
    ) {
        return null;
    }


    const compatible =
        supportedFormFactors.some(
            (formFactor) =>
                normalize(formFactor) ===
                motherboardFormFactor
        );


    if (!compatible) {

        return createIssue(

            ["motherboard", "case"],

            `La motherboard utiliza formato ${motherboardSpecs.formFactor}, pero el case no soporta ese formato.`

        );

    }


    return null;

};


/* =========================================================
   GPU ↔ CASE
========================================================= */

const checkGpuCase = (
    gpu,
    pcCase
) => {

    if (
        !gpu ||
        !pcCase
    ) {
        return null;
    }


    const gpuSpecs =
        getSpecs(gpu);


    const caseSpecs =
        getSpecs(pcCase);


    const gpuLength =
        getNumber(
            gpuSpecs.length
        );


    const maxGpuLength =
        getNumber(
            caseSpecs.maxGpuLength
        );


    if (
        gpuLength === null ||
        maxGpuLength === null
    ) {
        return null;
    }


    if (
        gpuLength >
        maxGpuLength
    ) {

        return createIssue(

            ["gpu", "case"],

            `La GPU mide ${gpuSpecs.length}, pero el case admite GPUs de hasta ${caseSpecs.maxGpuLength}.`

        );

    }


    return null;

};


/* =========================================================
   CPU ↔ CPU COOLER
========================================================= */

const checkCpuCoolerCpu = (
    cpu,
    cooler
) => {

    if (
        !cpu ||
        !cooler
    ) {
        return null;
    }


    const cpuSpecs =
        getSpecs(cpu);


    const coolerSpecs =
        getSpecs(cooler);


    const cpuSocket =
        normalize(
            cpuSpecs.socket
        );


    const supportedSockets =
        coolerSpecs.socketSupport;


    if (
        !cpuSocket ||
        !supportedSockets
    ) {
        return null;
    }


    const compatible =
        arrayIncludesNormalized(
            supportedSockets,
            cpuSpecs.socket
        );


    if (!compatible) {

        return createIssue(

            ["cpu", "cooler"],

            `El CPU utiliza socket ${cpuSpecs.socket}, pero el cooler no soporta ese socket.`

        );

    }


    return null;

};


/* =========================================================
   CPU COOLER ↔ CASE
========================================================= */

const checkCoolerCase = (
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
        getSpecs(cooler);


    const caseSpecs =
        getSpecs(pcCase);


    /*
     * AIO / refrigeración líquida
     */

    if (
        normalize(coolerSpecs.type) ===
        "aio"
    ) {

        const radiatorSize =
            normalize(
                coolerSpecs.radiatorSize
            );


        const supportedRadiators =
            toArray(
                caseSpecs.radiatorSupport
            );


        if (
            radiatorSize &&
            supportedRadiators.length > 0
        ) {

            const compatible =
                supportedRadiators.some(
                    (size) =>
                        normalize(size) ===
                        radiatorSize
                );


            if (!compatible) {

                return createIssue(

                    ["cooler", "case"],

                    `El cooler utiliza un radiador de ${coolerSpecs.radiatorSize}, pero el case no soporta ese tamaño.`

                );

            }

        }

    }


    /*
     * Cooler de aire
     *
     * Solo hacemos esta validación si el producto
     * realmente tiene una especificación "height".
     */

    const coolerHeight =
        getNumber(
            coolerSpecs.height
        );


    const maxCoolerHeight =
        getNumber(
            caseSpecs.maxCpuCoolerHeight
        );


    if (
        coolerHeight !== null &&
        maxCoolerHeight !== null &&
        coolerHeight >
        maxCoolerHeight
    ) {

        return createIssue(

            ["cooler", "case"],

            `El cooler mide ${coolerSpecs.height}, pero el case admite coolers de hasta ${caseSpecs.maxCpuCoolerHeight}.`

        );

    }


    return null;

};


/* =========================================================
   GPU ↔ PSU — POTENCIA
========================================================= */

const checkGpuPsuPower = (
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


/* =========================================================
   GPU ↔ PSU — CONECTOR
========================================================= */


/**
 * Normaliza nombres de conectores de GPU.
 *
 * Actualmente consideramos como familia equivalente:
 *
 * 12VHPWR
 * 12V-2x6
 *
 * porque ambos corresponden al conector de alimentación
 * de 16 pines utilizado por GPUs modernas.
 */
const normalizePowerConnector = (
    value
) => {

    const text =
        normalize(value);


    if (
        text.includes("12v-2x6") ||
        text.includes("12v2x6") ||
        text.includes("12vhpwr")
    ) {

        return "16-pin";

    }


    if (
        text.includes("16-pin")
    ) {

        return "16-pin";

    }


    if (
        text.includes("8-pin") ||
        text.includes("6+2")
    ) {

        return "8-pin";

    }


    if (
        text.includes("6-pin")
    ) {

        return "6-pin";

    }


    return null;

};


/**
 * Cuenta conectores de una familia.
 *
 * Ejemplo:
 *
 * "1x 16-pin, 2x 6+2-pin PCIe"
 *
 * devuelve:
 *
 * {
 *   "16-pin": 1,
 *   "8-pin": 2
 * }
 */
const getPowerConnectors =
    (value) => {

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


        const sixteenPin =
            text.match(
                /(\d+)\s*x?\s*(?:16-pin|12v-2x6|12vhpwr)/i
            );


        if (sixteenPin) {

            result["16-pin"] =
                Number(
                    sixteenPin[1]
                );

        }


        const eightPin =
            text.match(
                /(\d+)\s*x?\s*(?:6\+2-pin|8-pin)/i
            );


        if (eightPin) {

            result["8-pin"] =
                Number(
                    eightPin[1]
                );

        }


        const sixPin =
            text.match(
                /(\d+)\s*x?\s*6-pin/i
            );


        if (sixPin) {

            result["6-pin"] =
                Number(
                    sixPin[1]
                );

        }


        return result;

    };


const checkGpuPsuConnector = (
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


    if (!gpuConnector) {
        return null;
    }


    const psuConnectors =
        getPowerConnectors(
            psuSpecs.gpuConnector
        );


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


    if (
        gpuConnector === "6-pin"
    ) {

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


/* =========================================================
   CPU TDP / PSU — ADVERTENCIA DE CONSUMO
========================================================= */

/*
 * NO utilizamos el TDP del CPU como si fuera el consumo
 * total del PC.
 *
 * El consumo real depende de CPU + GPU + motherboard +
 * almacenamiento + ventiladores + otros componentes.
 *
 * Por eso esta validación NO se marca como incompatibilidad
 * crítica todavía.
 *
 * La dejamos preparada para una futura estimación.
 */


/* =========================================================
   GPU ↔ MONITOR
========================================================= */

/*
 * Esta relación tampoco se considera incompatibilidad
 * crítica por ahora.
 *
 * Una GPU puede tener diferentes salidas y adaptadores.
 *
 * Por eso solamente la dejamos como posible advertencia
 * futura.
 */


/* =========================================================
   STORAGE ↔ MOTHERBOARD
========================================================= */

/*
 * No hacemos una validación estricta de PCIe 4.0 vs 5.0.
 *
 * PCIe es retrocompatible.
 *
 * Ejemplo:
 *
 * SSD PCIe 5.0
 * +
 * Motherboard PCIe 4.0
 *
 * NO significa automáticamente incompatibilidad.
 *
 * Para una validación precisa de M.2 necesitaríamos conocer
 * la interfaz exacta de cada slot M.2 de la motherboard.
 */


/* =========================================================
   VALIDACIÓN COMPLETA DEL BUILD
========================================================= */

export const checkBuildCompatibility = (
    build
) => {

    const issues = [];


    if (!build) {

        return emptyResult();

    }


    const cpu =
        build.cpu;


    const motherboard =
        build.motherboard;


    const memory =
        build.memory;


    const gpu =
        build.gpu;


    const pcCase =
        build.case;


    const cooler =
        build.cooler;


    const psu =
        build.psu;


    /* =====================================================
       CPU ↔ MOTHERBOARD
    ===================================================== */

    const cpuMotherboardIssue =
        checkCpuMotherboard(
            cpu,
            motherboard
        );


    if (
        cpuMotherboardIssue
    ) {

        issues.push(
            cpuMotherboardIssue
        );

    }


    /* =====================================================
       MOTHERBOARD ↔ RAM
    ===================================================== */

    const motherboardRamIssue =
        checkMotherboardRam(
            motherboard,
            memory
        );


    if (
        motherboardRamIssue
    ) {

        issues.push(
            motherboardRamIssue
        );

    }


    /* =====================================================
       MOTHERBOARD ↔ CASE
    ===================================================== */

    const motherboardCaseIssue =
        checkMotherboardCase(
            motherboard,
            pcCase
        );


    if (
        motherboardCaseIssue
    ) {

        issues.push(
            motherboardCaseIssue
        );

    }


    /* =====================================================
       GPU ↔ CASE
    ===================================================== */

    const gpuCaseIssue =
        checkGpuCase(
            gpu,
            pcCase
        );


    if (
        gpuCaseIssue
    ) {

        issues.push(
            gpuCaseIssue
        );

    }


    /* =====================================================
       CPU ↔ COOLER
    ===================================================== */

    const cpuCoolerIssue =
        checkCpuCoolerCpu(
            cpu,
            cooler
        );


    if (
        cpuCoolerIssue
    ) {

        issues.push(
            cpuCoolerIssue
        );

    }


    /* =====================================================
       COOLER ↔ CASE
    ===================================================== */

    const coolerCaseIssue =
        checkCoolerCase(
            cooler,
            pcCase
        );


    if (
        coolerCaseIssue
    ) {

        issues.push(
            coolerCaseIssue
        );

    }


    /* =====================================================
       GPU ↔ PSU — POTENCIA
    ===================================================== */

    const gpuPsuPowerIssue =
        checkGpuPsuPower(
            gpu,
            psu
        );


    if (
        gpuPsuPowerIssue
    ) {

        issues.push(
            gpuPsuPowerIssue
        );

    }


    /* =====================================================
       GPU ↔ PSU — CONECTOR
    ===================================================== */

    const gpuPsuConnectorIssue =
        checkGpuPsuConnector(
            gpu,
            psu
        );


    if (
        gpuPsuConnectorIssue
    ) {

        issues.push(
            gpuPsuConnectorIssue
        );

    }


    /* =====================================================
       RESULTADO
    ===================================================== */

    return {

        compatible:
            issues.length === 0,

        issues

    };

};


/* =========================================================
   COMPATIBILIDAD DE UN PRODUCTO CANDIDATO
========================================================= */

/*
 * ESTA FUNCIÓN SE DEJA DISPONIBLE PARA EL FUTURO.
 *
 * Actualmente ProductSelector NO la utiliza porque
 * decidimos que el usuario debe poder agregar cualquier
 * componente.
 *
 * El Builder sigue siendo el encargado de mostrar las
 * incompatibilidades.
 */

export const checkCandidateCompatibility = (
    build,
    componentKey,
    candidateProduct
) => {

    if (
        !candidateProduct ||
        !componentKey
    ) {

        return {

            compatible: true,

            issues: []

        };

    }


    const candidateBuild = {

        ...(build || {}),

        [componentKey]:
            candidateProduct

    };


    const result =
        checkBuildCompatibility(
            candidateBuild
        );


    const relevantIssues =
        (result.issues || [])
            .filter(
                (issue) =>
                    Array.isArray(
                        issue.components
                    ) &&
                    issue.components.includes(
                        componentKey
                    )
            );


    return {

        compatible:
            relevantIssues.length === 0,

        issues:
            relevantIssues

    };

};


/* =========================================================
   EXPORT DEFAULT
========================================================= */

export default {
    checkBuildCompatibility,
    checkCandidateCompatibility
};