import {
    getSpecs,
    normalize,
    arrayIncludesNormalized,
    createIssue
} from "./helpers";


// =========================================================
// CPU ↔ MOTHERBOARD
// =========================================================

export const checkCpuMotherboard = (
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


// =========================================================
// CPU ↔ CPU COOLER
// =========================================================

export const checkCpuCooler = (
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