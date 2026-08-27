import {
    emptyResult
} from "./helpers";


import {
    checkCpuMotherboard,
    checkCpuCooler
} from "./cpuRules";


import {
    checkMotherboardRam,
    checkMotherboardCase,
    checkMotherboardStorage
} from "./motherboardRules";


import {
    checkGpuCase
} from "./gpuRules";


import {
    checkCoolerCase
} from "./coolerRules";


import {
    checkGpuPsuPower,
    checkGpuPsuConnector,
    checkBuildPsuPower,
    checkBuildPsuMargin
} from "./psuRules";


// =========================================================
// VALIDACIÓN COMPLETA DEL BUILD
// =========================================================

export const checkBuildCompatibility = (
    build
) => {

    if (!build) {

        return emptyResult();

    }


    const issues = [];


    const rules = [

        // =================================================
        // CPU
        // =================================================

        () =>
            checkCpuMotherboard(
                build.cpu,
                build.motherboard
            ),

        () =>
            checkCpuCooler(
                build.cpu,
                build.cooler
            ),


        // =================================================
        // MOTHERBOARD
        // =================================================

        () =>
            checkMotherboardRam(
                build.motherboard,
                build.memory
            ),

        () =>
            checkMotherboardCase(
                build.motherboard,
                build.case
            ),

        () =>
            checkMotherboardStorage(
                build.motherboard,
                build.storage
            ),


        // =================================================
        // GPU
        // =================================================

        () =>
            checkGpuCase(
                build.gpu,
                build.case
            ),


        // =================================================
        // COOLER
        // =================================================

        () =>
            checkCoolerCase(
                build.cooler,
                build.case
            ),


        // =================================================
        // PSU
        // =================================================

        () =>
            checkGpuPsuPower(
                build.gpu,
                build.psu
            ),

        () =>
            checkGpuPsuConnector(
                build.gpu,
                build.psu
            ),

        () =>
            checkBuildPsuPower(
                build
            ),

        () =>
            checkBuildPsuMargin(
                build
            )

    ];


    // =====================================================
    // EJECUTAR TODAS LAS REGLAS
    // =====================================================

    rules.forEach(
        rule => {

            const issue =
                rule();


            if (issue) {

                issues.push(
                    issue
                );

            }

        }
    );


    // =====================================================
    // CLASIFICAR RESULTADOS
    // =====================================================

    const errors =
        issues.filter(
            issue =>
                issue.severity === "error"
        );


    const warnings =
        issues.filter(
            issue =>
                issue.severity === "warning"
        );


    // =====================================================
    // RESULTADO
    // =====================================================

    return {

        compatible:
            errors.length === 0,

        issues,

        errors,

        warnings

    };

};


// =========================================================
// COMPATIBILIDAD DE PRODUCTO CANDIDATO
// =========================================================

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

            issues: [],

            errors: [],

            warnings: []

        };

    }


    // =====================================================
    // VALOR ACTUAL DEL COMPONENTE
    // =====================================================

    const currentValue =
        build?.[componentKey];


    let candidateValue;


    // =====================================================
    // COMPONENTES MÚLTIPLES
    // =====================================================

    /*
     * Solamente RAM y Storage pueden tener
     * múltiples productos.
     *
     * No utilizamos quantity aquí.
     *
     * quantity continúa representando
     * el stock/disponibilidad del producto.
     */

    if (
        componentKey === "memory" ||
        componentKey === "storage"
    ) {

        const currentProducts =
            Array.isArray(
                currentValue
            )

                ? currentValue

                : (
                    currentValue
                        ? [currentValue]
                        : []
                );


        candidateValue = [

            ...currentProducts,

            candidateProduct

        ];

    }


    // =====================================================
    // COMPONENTES ÚNICOS
    // =====================================================

    else {

        candidateValue =
            candidateProduct;

    }


    // =====================================================
    // CONSTRUIR BUILD DE PRUEBA
    // =====================================================

    const candidateBuild = {

        ...(build || {}),

        [componentKey]:
            candidateValue

    };


    // =====================================================
    // EJECUTAR COMPATIBILIDAD
    // =====================================================

    const result =
        checkBuildCompatibility(
            candidateBuild
        );


    // =====================================================
    // FILTRAR INCIDENCIAS RELEVANTES
    // =====================================================

    const relevantIssues =
        (result.issues || [])
            .filter(
                issue =>

                    Array.isArray(
                        issue.components
                    ) &&

                    issue.components.includes(
                        componentKey
                    )
            );


    // =====================================================
    // ERRORES
    // =====================================================

    const errors =
        relevantIssues.filter(
            issue =>
                issue.severity === "error"
        );


    // =====================================================
    // WARNINGS
    // =====================================================

    const warnings =
        relevantIssues.filter(
            issue =>
                issue.severity === "warning"
        );


    // =====================================================
    // RESULTADO
    // =====================================================

    return {

        /*
         * El candidato es incompatible solamente
         * cuando existe un error.
         */

        compatible:
            errors.length === 0,


        issues:
            relevantIssues,


        errors,


        warnings

    };

};


// =========================================================
// EXPORT DEFAULT
// =========================================================

export default {

    checkBuildCompatibility,

    checkCandidateCompatibility

};