import {
    checkCandidateCompatibility
} from "./index";


// =========================================================
// EVALUAR CANDIDATO
// =========================================================

export const evaluateCandidateCompatibility = (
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


    return checkCandidateCompatibility(

        build,

        componentKey,

        candidateProduct

    );

};


// =========================================================
// EVALUAR MÚLTIPLES CANDIDATOS
// =========================================================

export const evaluateCandidatesCompatibility = (
    build,
    componentKey,
    products
) => {

    if (
        !Array.isArray(products)
    ) {

        return [];

    }


    return products.map(

        (
            product
        ) => {

            const compatibility =
                evaluateCandidateCompatibility(

                    build,

                    componentKey,

                    product

                );


            return {

                ...product,

                compatibility

            };

        }

    );

};


// =========================================================
// EXPORT DEFAULT
// =========================================================

export default {

    evaluateCandidateCompatibility,

    evaluateCandidatesCompatibility

};