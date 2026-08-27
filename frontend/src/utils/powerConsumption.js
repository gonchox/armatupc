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


// =========================================================
// UTILIDADES
// =========================================================

/**
 * Obtiene las specifications de un producto.
 */
const getSpecs = (
    product
) => {

    return product?.specifications || {};

};


/**
 * Convierte valores como:
 *
 * "250 W" → 250
 * "120W"  → 120
 * 250     → 250
 *
 * Si no encuentra un número devuelve 0.
 */
const getNumber = (
    value
) => {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {

        return 0;

    }


    if (
        typeof value === "number"
    ) {

        return value;

    }


    const match =
        String(value)
            .replace(",", ".")
            .match(
                /-?\d+(\.\d+)?/
            );


    return match
        ? Number(match[0])
        : 0;

};


// =========================================================
// CONSUMO CPU
// =========================================================

/**
 * CPU
 *
 * Utilizamos el TDP como aproximación del consumo
 * del procesador.
 */
const getCpuConsumption = (
    cpu
) => {

    if (!cpu) {

        return 0;

    }


    const specs =
        getSpecs(cpu);


    return getNumber(
        specs.tdp
    );

};


// =========================================================
// CONSUMO GPU
// =========================================================

/**
 * GPU individual
 *
 * Utilizamos powerConsumption porque es un dato
 * específico del producto.
 */
const getSingleGpuConsumption = (
    gpu
) => {

    if (!gpu) {

        return 0;

    }


    const specs =
        getSpecs(gpu);


    return getNumber(
        specs.powerConsumption
    );

};


/**
 * GPU
 *
 * Puede recibir:
 *
 * - un producto individual
 * - un array de productos
 *
 * Si existen varias GPUs,
 * suma el consumo de todas.
 */
const getGpuConsumption = (
    gpu
) => {

    if (!gpu) {

        return 0;

    }


    // =====================================================
    // VARIAS GPU
    // =====================================================

    if (
        Array.isArray(gpu)
    ) {

        return gpu.reduce(
            (
                total,
                product
            ) => {

                return (
                    total +
                    getSingleGpuConsumption(
                        product
                    )
                );

            },
            0
        );

    }


    // =====================================================
    // UNA GPU
    // =====================================================

    return getSingleGpuConsumption(
        gpu
    );

};


// =========================================================
// CONSUMO MOTHERBOARD
// =========================================================

/**
 * Motherboard
 *
 * Las motherboards no tienen actualmente un campo
 * de consumo en tus specifications.
 *
 * Utilizamos una estimación fija.
 */
const getMotherboardConsumption = (
    motherboard
) => {

    if (!motherboard) {

        return 0;

    }


    const specs =
        getSpecs(
            motherboard
        );


    if (
        specs.powerConsumption !== undefined
    ) {

        return getNumber(
            specs.powerConsumption
        );

    }


    return 50;

};


// =========================================================
// CONSUMO RAM
// =========================================================

/**
 * RAM individual
 *
 * Utilizamos powerConsumption si existe.
 *
 * Si no existe, estimamos:
 *
 * 1 módulo = 5W
 *
 * Si el producto es un kit:
 *
 * 1x16GB = 1 módulo = 5W
 * 2x16GB = 2 módulos = 10W
 * 4x16GB = 4 módulos = 20W
 */
const getSingleRamConsumption = (
    memory
) => {

    if (!memory) {

        return 0;

    }


    const specs =
        getSpecs(
            memory
        );


    // =====================================================
    // CONSUMO ESPECÍFICO
    // =====================================================

    if (
        specs.powerConsumption !== undefined
    ) {

        return getNumber(
            specs.powerConsumption
        );

    }


    // =====================================================
    // DETECTAR KIT
    // =====================================================

    if (
        specs.kit
    ) {

        const match =
            String(
                specs.kit
            ).match(
                /^(\d+)\s*x/i
            );


        if (match) {

            const modules =
                Number(
                    match[1]
                );


            return modules * 5;

        }

    }


    // =====================================================
    // MÓDULO INDIVIDUAL
    // =====================================================

    return 5;

};


/**
 * RAM
 *
 * Puede recibir:
 *
 * - un producto
 * - varios productos
 *
 * Cada producto representa un kit o módulo
 * independiente.
 */
const getRamConsumption = (
    memory
) => {

    if (!memory) {

        return 0;

    }


    // =====================================================
    // VARIOS PRODUCTOS
    // =====================================================

    if (
        Array.isArray(memory)
    ) {

        return memory.reduce(
            (
                total,
                product
            ) => {

                return (
                    total +
                    getSingleRamConsumption(
                        product
                    )
                );

            },
            0
        );

    }


    // =====================================================
    // UN PRODUCTO
    // =====================================================

    return getSingleRamConsumption(
        memory
    );

};


// =========================================================
// CONSUMO STORAGE
// =========================================================

/**
 * Almacenamiento individual.
 *
 * Si posteriormente agregamos powerConsumption
 * al producto, utilizamos ese valor.
 *
 * Por ahora usamos una estimación de 5W.
 */
const getSingleStorageConsumption = (
    storage
) => {

    if (!storage) {

        return 0;

    }


    const specs =
        getSpecs(
            storage
        );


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
 * Almacenamiento
 *
 * Puede recibir:
 *
 * - un producto
 * - varios productos
 */
const getStorageConsumption = (
    storage
) => {

    if (!storage) {

        return 0;

    }


    // =====================================================
    // VARIOS STORAGE
    // =====================================================

    if (
        Array.isArray(storage)
    ) {

        return storage.reduce(
            (
                total,
                product
            ) => {

                return (
                    total +
                    getSingleStorageConsumption(
                        product
                    )
                );

            },
            0
        );

    }


    // =====================================================
    // UN STORAGE
    // =====================================================

    return getSingleStorageConsumption(
        storage
    );

};


// =========================================================
// CONSUMO CPU COOLER
// =========================================================

/**
 * CPU Cooler
 *
 * Si tiene powerConsumption utilizamos ese valor.
 *
 * En caso contrario:
 *
 * AIO → 8W
 * Aire → 5W
 */
const getCoolerConsumption = (
    cooler
) => {

    if (!cooler) {

        return 0;

    }


    const specs =
        getSpecs(
            cooler
        );


    if (
        specs.powerConsumption !== undefined
    ) {

        return getNumber(
            specs.powerConsumption
        );

    }


    if (
        String(
            specs.type || ""
        )
            .toLowerCase() === "aio"
    ) {

        return 8;

    }


    return 5;

};


// =========================================================
// CONSUMO CASE
// =========================================================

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
const getCaseConsumption = (
    pcCase
) => {

    if (!pcCase) {

        return 0;

    }


    const specs =
        getSpecs(
            pcCase
        );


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


// =========================================================
// CONSUMO TOTAL
// =========================================================

export const calculatePowerConsumption = (
    build
) => {

    if (!build) {

        return 0;

    }


    // =====================================================
    // CPU
    // =====================================================

    const cpu =
        getCpuConsumption(
            build.cpu
        );


    // =====================================================
    // GPU
    // =====================================================

    const gpu =
        getGpuConsumption(
            build.gpu
        );


    // =====================================================
    // MOTHERBOARD
    // =====================================================

    const motherboard =
        getMotherboardConsumption(
            build.motherboard
        );


    // =====================================================
    // RAM
    // =====================================================

    const memory =
        getRamConsumption(
            build.memory
        );


    // =====================================================
    // STORAGE
    // =====================================================

    const storage =
        getStorageConsumption(
            build.storage
        );


    // =====================================================
    // COOLER
    // =====================================================

    const cooler =
        getCoolerConsumption(
            build.cooler
        );


    // =====================================================
    // CASE
    // =====================================================

    const pcCase =
        getCaseConsumption(
            build.case
        );


    // =====================================================
    // TOTAL
    // =====================================================

    const total =
        cpu +
        gpu +
        motherboard +
        memory +
        storage +
        cooler +
        pcCase;


    return Math.round(
        total
    );

};


// =========================================================
// DETALLE DEL CONSUMO
// =========================================================

/**
 * Devuelve el consumo separado por componente.
 *
 * Ejemplo:
 *
 * CPU             120 W
 * GPU             250 W
 * Motherboard      50 W
 * RAM              10 W
 * SSD              10 W
 * Cooler             8 W
 * Case               6 W
 * ---------------------
 * Total            454 W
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

        // =================================================
        // CPU
        // =================================================

        cpu:
            getCpuConsumption(
                build.cpu
            ),


        // =================================================
        // GPU
        // =================================================

        gpu:
            getGpuConsumption(
                build.gpu
            ),


        // =================================================
        // MOTHERBOARD
        // =================================================

        motherboard:
            getMotherboardConsumption(
                build.motherboard
            ),


        // =================================================
        // RAM
        // =================================================

        memory:
            getRamConsumption(
                build.memory
            ),


        // =================================================
        // STORAGE
        // =================================================

        storage:
            getStorageConsumption(
                build.storage
            ),


        // =================================================
        // COOLER
        // =================================================

        cooler:
            getCoolerConsumption(
                build.cooler
            ),


        // =================================================
        // CASE
        // =================================================

        case:
            getCaseConsumption(
                build.case
            )

    };


    // =====================================================
    // TOTAL
    // =====================================================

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


// =========================================================
// FUENTE DE PODER
// =========================================================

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
        getSpecs(
            psu
        );


    return getNumber(
        specs.wattage
    );

};


// =========================================================
// MARGEN PSU
// =========================================================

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


    return (
        psuWattage -
        consumption
    );

};


// =========================================================
// VALIDAR PSU
// =========================================================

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


    return (
        psuWattage >=
        consumption
    );

};


// =========================================================
// EXPORT DEFAULT
// =========================================================

export default {

    calculatePowerConsumption,

    getPowerConsumptionDetails,

    getPsuWattage,

    getPsuMargin,

    hasEnoughPsuPower

};