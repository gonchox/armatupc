import {
    getSpecs,
    getNumber,
    normalize,
    toArray,
    createIssue
} from "./helpers";


// =========================================================
// OBTENER CANTIDAD DE MÓDULOS DE UN KIT
// =========================================================

const getKitModules = (
    memory
) => {

    if (!memory) {
        return 0;
    }


    const specs =
        getSpecs(
            memory
        );


    const kit =
        specs.kit;


    if (!kit) {
        return 1;
    }


    const match =
        String(kit)
            .trim()
            .match(
                /^(\d+)\s*x/i
            );


    if (!match) {
        return 1;
    }


    return Math.max(
        1,
        Number(match[1]) || 1
    );

};


// =========================================================
// OBTENER CAPACIDAD TOTAL DE UN KIT
// =========================================================

const getKitCapacity = (
    memory
) => {

    if (!memory) {
        return 0;
    }


    const specs =
        getSpecs(
            memory
        );


    const capacity =
        getNumber(
            specs.capacity
        );


    if (capacity === null) {
        return 0;
    }


    const modules =
        getKitModules(
            memory
        );


    return (
        capacity *
        modules
    );

};


// =========================================================
// NORMALIZAR MEMORIAS
// =========================================================

const getMemoryProducts = (
    memory
) => {

    if (!memory) {
        return [];
    }


    if (Array.isArray(memory)) {

        return memory.filter(
            Boolean
        );

    }


    return [
        memory
    ];

};


// =========================================================
// MOTHERBOARD ↔ RAM
// =========================================================

export const checkMotherboardRam = (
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
        getSpecs(
            motherboard
        );


    const memoryProducts =
        getMemoryProducts(
            memory
        );

    console.log(
        "========== RAM COMPATIBILITY =========="
    );

    console.log(
        "Motherboard:",
        motherboard
    );

    console.log(
        "Motherboard specs:",
        motherboardSpecs
    );

    console.log(
        "Memory products:",
        memoryProducts
    );

    console.log(
        "Memory slots:",
        motherboardSpecs.memorySlots
    );

    memoryProducts.forEach(
        (
            memoryProduct,
            index
        ) => {

            console.log(
                `RAM ${index + 1} specs:`,
                getSpecs(
                    memoryProduct
                )
            );

            console.log(
                `RAM ${index + 1} modules:`,
                getKitModules(
                    memoryProduct
                )
            );

        }
    );


    if (
        memoryProducts.length === 0
    ) {
        return null;
    }


    // =====================================================
    // TIPO DE MEMORIA
    // =====================================================

    const motherboardMemoryType =
        normalize(
            motherboardSpecs.memoryType
        );


    /*
     * Validamos cada kit seleccionado.
     *
     * Ejemplo:
     *
     * Motherboard → DDR5
     *
     * RAM 1 → DDR5
     * RAM 2 → DDR4
     *
     * Resultado:
     *
     * ❌ incompatibilidad
     */

    if (
        motherboardMemoryType
    ) {

        for (
            const memoryProduct
            of memoryProducts
        ) {

            const memorySpecs =
                getSpecs(
                    memoryProduct
                );


            const ramType =
                normalize(
                    memorySpecs.type
                );


            if (
                ramType &&
                motherboardMemoryType !== ramType
            ) {

                return createIssue(

                    [
                        "motherboard",
                        "memory"
                    ],

                    `La motherboard utiliza ${motherboardSpecs.memoryType}, pero la memoria seleccionada es ${memorySpecs.type}.`

                );

            }

        }

    }


    // =====================================================
    // CANTIDAD TOTAL DE MÓDULOS
    // =====================================================

    const memorySlots =
        getNumber(
            motherboardSpecs.memorySlots
        );


    /*
     * Sumamos TODOS los módulos.
     *
     * Ejemplo:
     *
     * Kit 1 → 2x16GB = 2 módulos
     * Kit 2 → 2x16GB = 2 módulos
     *
     * Total = 4 módulos
     */

    const totalModules =
        memoryProducts.reduce(

            (
                total,
                memoryProduct
            ) => {

                return (
                    total +
                    getKitModules(
                        memoryProduct
                    )
                );

            },

            0

        );


    if (
        memorySlots !== null &&
        memorySlots > 0 &&
        totalModules > memorySlots
    ) {

        return createIssue(

            [
                "motherboard",
                "memory"
            ],

            `La configuración de memoria requiere ${totalModules} módulos, pero la motherboard solo dispone de ${memorySlots} slots de memoria.`

        );

    }


    // =====================================================
    // CAPACIDAD MÁXIMA DE MEMORIA
    // =====================================================

    const maxMemory =
        getNumber(
            motherboardSpecs.maxMemory
        );


    /*
     * Sumamos la capacidad de TODOS los kits.
     *
     * Ejemplo:
     *
     * Kit 1 → 2x16GB = 32GB
     * Kit 2 → 2x16GB = 32GB
     *
     * Total = 64GB
     */

    const totalMemory =
        memoryProducts.reduce(

            (
                total,
                memoryProduct
            ) => {

                return (
                    total +
                    getKitCapacity(
                        memoryProduct
                    )
                );

            },

            0

        );


    if (
        maxMemory !== null &&
        totalMemory > maxMemory
    ) {

        return createIssue(

            [
                "motherboard",
                "memory"
            ],

            `La configuración de memoria tiene una capacidad total de ${totalMemory}GB, pero la motherboard soporta como máximo ${motherboardSpecs.maxMemory}.`

        );

    }


    return null;

};


// =========================================================
// MOTHERBOARD ↔ CASE
// =========================================================

export const checkMotherboardCase = (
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
        getSpecs(
            motherboard
        );


    const caseSpecs =
        getSpecs(
            pcCase
        );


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

            (
                formFactor
            ) =>

                normalize(
                    formFactor
                ) ===
                motherboardFormFactor

        );


    if (!compatible) {

        return createIssue(

            [
                "motherboard",
                "case"
            ],

            `La motherboard utiliza formato ${motherboardSpecs.formFactor}, pero el case no soporta ese formato.`

        );

    }


    return null;

};


// =========================================================
// MOTHERBOARD ↔ STORAGE
// =========================================================

export const checkMotherboardStorage = (
    motherboard,
    storage
) => {

    if (
        !motherboard ||
        !storage
    ) {
        return null;
    }


    const motherboardSpecs =
        getSpecs(
            motherboard
        );


    const storageProducts =
        Array.isArray(storage)

            ? storage.filter(
                Boolean
            )

            : [
                storage
            ];


    if (
        storageProducts.length === 0
    ) {
        return null;
    }


    /*
     * Actualmente validamos que exista
     * al menos un slot M.2 cuando alguno
     * de los almacenamientos seleccionados
     * utiliza formato M.2.
     */

    const m2Slots =
        getNumber(
            motherboardSpecs.m2Slots
        );


    if (
        m2Slots === null
    ) {
        return null;
    }


    const m2StorageProducts =
        storageProducts.filter(

            (
                storageProduct
            ) => {

                const storageSpecs =
                    getSpecs(
                        storageProduct
                    );


                const storageFormFactor =
                    normalize(
                        storageSpecs.formFactor
                    );


                return storageFormFactor.includes(
                    "m.2"
                );

            }

        );


    if (
        m2StorageProducts.length === 0
    ) {
        return null;
    }


    /*
     * Ahora que podemos agregar
     * múltiples unidades M.2,
     * debemos comprobar la cantidad
     * total de slots utilizados.
     */

    if (
        m2StorageProducts.length >
        m2Slots
    ) {

        return createIssue(

            [
                "motherboard",
                "storage"
            ],

            `La configuración requiere ${m2StorageProducts.length} slots M.2, pero la motherboard solo dispone de ${m2Slots}.`

        );

    }


    return null;

};