// =========================================================
// PRODUCT SELECTOR HELPERS
// =========================================================


/**
 * Obtiene una especificación del producto.
 */
export const getSpecificationValue = (
    product,
    key
) => {

    if (
        !product?.specifications
    ) {

        return null;

    }


    return (
        product.specifications[key] ??
        null
    );

};


/**
 * Extrae el primer número de un valor.
 *
 * Ejemplos:
 *
 * "750W"   → 750
 * "165 mm" → 165
 * "32 GB"  → 32
 */
export const extractNumber = (
    value
) => {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {

        return null;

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
                /-?\d+(?:\.\d+)?/
            );


    return match
        ? Number(match[0])
        : null;

};


/**
 * Formatea una especificación
 * para mostrarla en la tabla.
 */
export const formatSpecification = (
    value
) => {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {

        return "—";

    }


    if (
        Array.isArray(value)
    ) {

        return value.join(
            ", "
        );

    }


    if (
        typeof value === "object"
    ) {

        return JSON.stringify(
            value
        );

    }


    if (
        typeof value === "boolean"
    ) {

        return value
            ? "Sí"
            : "No";

    }


    return String(value);

};