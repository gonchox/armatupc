import {
    getSpecs,
    getNumber,
    createIssue
} from "./helpers";


// =========================================================
// GPU ↔ CASE
// =========================================================

export const checkGpuCase = (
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