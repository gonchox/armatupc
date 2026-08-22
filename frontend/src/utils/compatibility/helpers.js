// src/utils/compatibility/helpers.js

export const getSpecs = (product) => {
    return product?.specifications || {};
};


export const getNumber = (value) => {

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
        .match(/-?\d+(?:\.\d+)?/);

    return match
        ? Number(match[0])
        : null;
};


export const normalize = (value) => {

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


export const toArray = (value) => {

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


export const arrayIncludesNormalized = (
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


export const getGB = (value) => {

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


export const createIssue = (
    components,
    message,
    severity = "error"
) => {

    return {
        components,
        message,
        severity
    };
};


export const emptyResult = () => {

    return {
        compatible: true,
        issues: []
    };
};