// src/utils/powerConsumption.js

/*
 * =========================================================
 * ESTIMACIÓN DE CONSUMO
 * =========================================================
 *
 * Este archivo calcula el consumo aproximado del PC
 * utilizando las specifications de los componentes.
 *
 * NO representa el consumo real medido en tiempo real.
 * Es una estimación para ayudar al usuario a elegir
 * una fuente de poder adecuada.
 */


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
 * Convierte valores como:
 *
 * "250 W"  → 250
 * "120W"   → 120
 * 250      → 250
 *
 * Si no encuentra un número devuelve 0.
 */
const getNumber = (value) => {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return 0;
    }

    if (typeof value === "number") {
        return value;
    }

    const match = String(value)
        .replace(",", ".")
        .match(/-?\d+(\.\d+)?/);

    return match
        ? Number(match[0])
        : 0;
};


/* =========================================================
   CONSUMO POR COMPONENTE
========================================================= */


/**
 * CPU
 *
 * Utilizamos el TDP como aproximación del consumo
 * del procesador.
 */
const getCpuConsumption = (cpu) => {

    if (!cpu) {
        return 0;
    }

    const specs = getSpecs(cpu);

    return getNumber(specs.tdp);
};


/**
 * GPU
 *
 * Utilizamos powerConsumption porque es un dato
 * específico del producto.
 */
const getGpuConsumption = (gpu) => {

    if (!gpu) {
        return 0;
    }

    const specs = getSpecs(gpu);

    return getNumber(specs.powerConsumption);
};


/**
 * Motherboard
 *
 * Las motherboards no tienen actualmente un campo
 * de consumo en tus specifications.
 *
 * Utilizamos una estimación fija.
 *
 * Este valor podrá modificarse posteriormente si
 * agregamos "powerConsumption" a las motherboards.
 */
const getMotherboardConsumption = (motherboard) => {

    if (!motherboard) {
        return 0;
    }

    const specs = getSpecs(motherboard);

    if (
        specs.powerConsumption !== undefined
    ) {
        return getNumber(
            specs.powerConsumption
        );
    }

    return 50;
};


/**
 * RAM
 *
 * Actualmente tus productos RAM no tienen
 * powerConsumption.
 *
 * Usamos una estimación aproximada por módulo.
 */
const getRamConsumption = (memory) => {

    if (!memory) {
        return 0;
    }

    const specs = getSpecs(memory);

    if (
        specs.powerConsumption !== undefined
    ) {
        return getNumber(
            specs.powerConsumption
        );
    }

    /*
     * Si existe "kit":
     *
     * "1x16GB" → 1 módulo
     * "2x16GB" → 2 módulos
     */
    if (specs.kit) {

        const match =
            String(specs.kit)
                .match(/^(\d+)\s*x/i);

        if (match) {

            const modules =
                Number(match[1]);

            return modules * 5;
        }
    }

    return 5;
};


/**
 * Almacenamiento
 *
 * Si posteriormente agregamos powerConsumption
 * al producto, utilizamos ese valor.
 *
 * Por ahora usamos una estimación de 5W.
 */
const getStorageConsumption = (storage) => {

    if (!storage) {
        return 0;
    }

    const specs = getSpecs(storage);

    if (
        specs.powerConsumption !== undefined
    ) {
        return getNumber(
            specs.powerConsumption
        );
    }

    return 5;
};


/**
 * CPU Cooler
 *
 * Si tiene powerConsumption utilizamos ese valor.
 *
 * En caso contrario:
 *
 * AIO → estimación de 8W
 * Cooler de aire → estimación de 5W
 */
const getCoolerConsumption = (cooler) => {

    if (!cooler) {
        return 0;
    }

    const specs = getSpecs(cooler);

    if (
        specs.powerConsumption !== undefined
    ) {
        return getNumber(
            specs.powerConsumption
        );
    }

    if (
        String(specs.type || "")
            .toLowerCase() === "aio"
    ) {
        return 8;
    }

    return 5;
};


/**
 * Case
 *
 * Los ventiladores incluidos pueden representar
 * consumo adicional.
 *
 * Si el producto tiene powerConsumption usamos
 * ese valor.
 *
 * De lo contrario estimamos 2W por ventilador.
 */
const getCaseConsumption = (pcCase) => {

    if (!pcCase) {
        return 0;
    }

    const specs = getSpecs(pcCase);

    if (
        specs.powerConsumption !== undefined
    ) {
        return getNumber(
            specs.powerConsumption
        );
    }

    const fans =
        getNumber(
            specs.includedFans
        );

    return fans * 2;
};


/* =========================================================
   CONSUMO TOTAL
========================================================= */

export const calculatePowerConsumption = (
    build
) => {

    if (!build) {
        return 0;
    }


    const cpu =
        getCpuConsumption(
            build.cpu
        );


    const gpu =
        getGpuConsumption(
            build.gpu
        );


    const motherboard =
        getMotherboardConsumption(
            build.motherboard
        );


    const memory =
        getRamConsumption(
            build.memory
        );


    const storage =
        getStorageConsumption(
            build.almacenamiento
        );


    const cooler =
        getCoolerConsumption(
            build.cooler
        );


    const pcCase =
        getCaseConsumption(
            build.case
        );


    const total =
        cpu +
        gpu +
        motherboard +
        memory +
        storage +
        cooler +
        pcCase;


    return Math.round(total);
};


/* =========================================================
   DETALLE DEL CONSUMO
========================================================= */

/**
 * Devuelve el consumo separado por componente.
 *
 * Esto nos sirve para mostrar posteriormente:
 *
 * CPU             120 W
 * GPU             250 W
 * Motherboard      50 W
 * RAM              5 W
 * SSD              5 W
 * Cooler            8 W
 * Ventiladores      6 W
 * --------------------
 * Total            444 W
 */
export const getPowerConsumptionDetails = (
    build
) => {

    if (!build) {

        return {

            cpu: 0,
            gpu: 0,
            motherboard: 0,
            memory: 0,
            storage: 0,
            cooler: 0,
            case: 0,
            total: 0

        };

    }


    const details = {

        cpu:
            getCpuConsumption(
                build.cpu
            ),

        gpu:
            getGpuConsumption(
                build.gpu
            ),

        motherboard:
            getMotherboardConsumption(
                build.motherboard
            ),

        memory:
            getRamConsumption(
                build.memory
            ),

        storage:
            getStorageConsumption(
                build.almacenamiento
            ),

        cooler:
            getCoolerConsumption(
                build.cooler
            ),

        case:
            getCaseConsumption(
                build.case
            )

    };


    details.total =
        Math.round(

            details.cpu +
            details.gpu +
            details.motherboard +
            details.memory +
            details.storage +
            details.cooler +
            details.case

        );


    return details;

};


/* =========================================================
   FUENTE DE PODER
========================================================= */

/**
 * Obtiene la potencia de la fuente seleccionada.
 */
export const getPsuWattage = (
    psu
) => {

    if (!psu) {
        return 0;
    }

    const specs =
        getSpecs(psu);

    return getNumber(
        specs.wattage
    );

};


/**
 * Calcula el margen disponible de la fuente.
 */
export const getPsuMargin = (
    build
) => {

    if (!build?.psu) {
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


    if (!psuWattage) {
        return null;
    }


    return psuWattage -
        consumption;

};


/**
 * Comprueba si la fuente tiene capacidad suficiente
 * según nuestra estimación.
 */
export const hasEnoughPsuPower = (
    build
) => {

    if (!build?.psu) {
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


    if (!psuWattage) {
        return null;
    }


    return psuWattage >=
        consumption;

};


/* =========================================================
   EXPORT DEFAULT
========================================================= */

export default {

    calculatePowerConsumption,

    getPowerConsumptionDetails,

    getPsuWattage,

    getPsuMargin,

    hasEnoughPsuPower

};