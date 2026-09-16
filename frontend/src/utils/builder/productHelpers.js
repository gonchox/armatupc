// =========================================================
// PRODUCT HELPERS
// =========================================================

/**
 * Obtiene el precio de un producto.
 */
export const getProductPrice = (
    product
) => {

    if (!product) {
        return 0;
    }


    if (
        typeof product.price === "number"
    ) {

        return product.price;

    }


    if (
        product.price !== undefined &&
        product.price !== null
    ) {

        const parsed =
            Number(
                String(product.price)
                    .replace(",", ".")
                    .replace(/[^\d.-]/g, "")
            );


        if (
            !Number.isNaN(parsed)
        ) {

            return parsed;

        }

    }


    if (
        product.prices
    ) {

        if (
            typeof product.prices.price === "number"
        ) {

            return product.prices.price;

        }


        if (
            product.prices.amount !== undefined
        ) {

            const parsed =
                Number(
                    String(product.prices.amount)
                        .replace(",", ".")
                        .replace(/[^\d.-]/g, "")
                );


            if (
                !Number.isNaN(parsed)
            ) {

                return parsed;

            }

        }

    }


    return 0;

};


/**
 * Obtiene la disponibilidad del producto.
 */
export const getProductAvailability = (
    product
) => {

    if (!product) {
        return null;
    }

    return (
        product.availability ??
        product.stockStatus ??
        product.available ??
        product.stock ??
        product.selectedOffer?.availability ??
        product.selectedOffer?.stockStatus ??
        product.selectedOffer?.available ??
        product.selectedOffer?.stock ??
        product.bestPrice?.availability ??
        product.bestPrice?.stockStatus ??
        product.bestPrice?.available ??
        product.bestPrice?.stock ??
        null
    );
};


/**
 * Obtiene la tienda del producto.
 */
export const getProductStore = (
    product
) => {

    if (!product) {
        return null;
    }


    return (
        product.store ??
        product.storeName ??
        product.shop ??
        product.retailer ??
        null
    );

};


/**
 * Obtiene el stock del producto.
 */
export const getProductStock = (
    product
) => {

    if (!product) {
        return null;
    }

    return (
        product.stock ??
        product.stockQuantity ??
        product.quantity ??
        product.selectedOffer?.stock ??
        product.selectedOffer?.stockQuantity ??
        product.selectedOffer?.quantity ??
        product.bestPrice?.stock ??
        product.bestPrice?.stockQuantity ??
        product.bestPrice?.quantity ??
        null
    );
};


/**
 * Obtiene la URL del producto.
 */
export const getProductUrl = (
    product
) => {

    if (!product) {
        return null;
    }


    return (
        product.url ??
        product.productUrl ??
        product.link ??
        product.href ??
        null
    );

};


/**
 * Obtiene las specifications del producto.
 */
export const getSpecifications = (
    product
) => {

    return (
        product?.specifications ||
        {}
    );

};


/**
 * Obtiene la potencia de la PSU.
 */
export const getPsuWattage = (
    product
) => {

    const specifications =
        getSpecifications(
            product
        );


    const value =
        specifications.wattage;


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
                /-?\d+(?:\.\d+)?/
            );


    return match
        ? Number(match[0])
        : 0;

};