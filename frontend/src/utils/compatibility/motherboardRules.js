import {
    getSpecs,
    getNumber,
    normalize,
    toArray,
    createIssue
} from "./helpers";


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


    const memorySpecs =
        getSpecs(
            memory
        );


    // =====================================================
    // TIPO DE MEMORIA
    // =====================================================

    const motherboardMemoryType =
        normalize(
            motherboardSpecs.memoryType
        );


    const ramType =
        normalize(
            memorySpecs.type
        );


    if (
        motherboardMemoryType &&
        ramType
    ) {

        if (
            motherboardMemoryType !==
            ramType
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


    // =====================================================
    // CANTIDAD DE MÓDULOS
    // =====================================================

    const memorySlots =
        getNumber(
            motherboardSpecs.memorySlots
        );


    const kit =
        memorySpecs.kit;


    if (
        kit &&
        memorySlots !== null &&
        memorySlots > 0
    ) {

        /*
         * Ejemplos:
         *
         * 1x16GB → 1 módulo
         * 2x16GB → 2 módulos
         * 4x16GB → 4 módulos
         */

        const match =
            String(kit)
                .trim()
                .match(
                    /^(\d+)\s*x/i
                );


        if (match) {

            const modules =
                Number(
                    match[1]
                );


            if (
                modules >
                memorySlots
            ) {

                return createIssue(

                    [
                        "motherboard",
                        "memory"
                    ],

                    `El kit de memoria incluye ${modules} módulos, pero la motherboard solo dispone de ${memorySlots} slots de memoria.`

                );

            }

        }

    }


    // =====================================================
    // CAPACIDAD MÁXIMA DE MEMORIA
    // =====================================================

    const maxMemory =
        getNumber(
            motherboardSpecs.maxMemory
        );


    const ramCapacity =
        getNumber(
            memorySpecs.capacity
        );


    if (
        maxMemory !== null &&
        ramCapacity !== null
    ) {

        /*
         * Por defecto asumimos 1 módulo.
         *
         * Ejemplos:
         *
         * 1x16GB → 16GB
         * 2x16GB → 32GB
         * 2x32GB → 64GB
         */

        let modules = 1;


        if (kit) {

            const match =
                String(kit)
                    .trim()
                    .match(
                        /^(\d+)\s*x/i
                    );


            if (match) {

                modules =
                    Number(
                        match[1]
                    );

            }

        }


        const totalMemory =
            ramCapacity *
            modules;


        if (
            totalMemory >
            maxMemory
        ) {

            return createIssue(

                [
                    "motherboard",
                    "memory"
                ],

                `La memoria seleccionada tiene una capacidad total de ${totalMemory}GB, pero la motherboard soporta como máximo ${motherboardSpecs.maxMemory}.`

            );

        }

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

            (formFactor) =>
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


    const storageSpecs =
        getSpecs(
            storage
        );


    // =====================================================
    // FORMATO M.2
    // =====================================================

    const storageFormFactor =
        normalize(
            storageSpecs.formFactor
        );


    /*
     * Solo validamos almacenamiento
     * con formato M.2.
     *
     * Ejemplo:
     *
     * M.2 2280 → requiere un slot M.2.
     *
     * No consideramos PCIe 4.0 vs 5.0
     * como incompatibilidad porque PCIe
     * es retrocompatible.
     */

    const isM2 =
        storageFormFactor.includes(
            "m.2"
        );


    if (!isM2) {

        return null;

    }


    // =====================================================
    // SLOTS M.2
    // =====================================================

    const m2Slots =
        getNumber(
            motherboardSpecs.m2Slots
        );


    /*
     * Si no tenemos información sobre los
     * slots M.2 de la motherboard, no podemos
     * determinar una incompatibilidad.
     */

    if (
        m2Slots === null
    ) {

        return null;

    }


    // =====================================================
    // VALIDAR EXISTENCIA DE SLOT
    // =====================================================

    if (
        m2Slots <= 0
    ) {

        return createIssue(

            [
                "motherboard",
                "storage"
            ],

            `El almacenamiento utiliza formato ${storageSpecs.formFactor}, pero la motherboard no dispone de slots M.2.`

        );

    }


    // =====================================================
    // PCIe
    // =====================================================

    /*
     * NO validamos estrictamente:
     *
     * SSD → PCIe 5.0 x4
     * Motherboard → PCIe 4.0
     *
     * porque PCIe es retrocompatible.
     *
     * El SSD puede funcionar a una velocidad
     * inferior a la máxima soportada por el SSD.
     *
     * Esto corresponde a una posible advertencia
     * de rendimiento, no a una incompatibilidad.
     */


    return null;

};