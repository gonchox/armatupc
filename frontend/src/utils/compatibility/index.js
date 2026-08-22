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
        (rule) => {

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
            (issue) =>
                issue.severity === "error"
        );


    const warnings =
        issues.filter(
            (issue) =>
                issue.severity === "warning"
        );


    // =====================================================
    // RESULTADO
    // =====================================================

    return {

        /*
         * El Build solamente es incompatible cuando
         * existe al menos un error.
         *
         * Las advertencias no hacen que el Build
         * sea incompatible.
         */

        compatible:
            errors.length === 0,


        /*
         * Todas las incidencias.
         */

        issues,


        /*
         * Solo incompatibilidades críticas.
         */

        errors,


        /*
         * Solo advertencias.
         */

        warnings

    };

};


// =========================================================
// COMPATIBILIDAD DE PRODUCTO CANDIDATO
// =========================================================

/*
 * Esta función queda disponible para el futuro.
 *
 * Actualmente ProductSelector no la utiliza porque
 * decidimos que el usuario puede seleccionar cualquier
 * componente.
 *
 * El Builder es quien muestra las incompatibilidades
 * y advertencias.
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

            issues: [],

            errors: [],

            warnings: []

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


    const errors =
        relevantIssues.filter(
            (issue) =>
                issue.severity === "error"
        );


    const warnings =
        relevantIssues.filter(
            (issue) =>
                issue.severity === "warning"
        );


    return {

        /*
         * El candidato solamente se considera
         * incompatible si tiene errores.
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