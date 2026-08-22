// =========================================================
// PRODUCT SELECTOR NAVIGATION
// =========================================================


// =========================================================
// CONSTRUIR PRODUCTO SELECCIONADO
// =========================================================

export const buildSelectedProduct = (
    product
) => {

    if (
        !product
    ) {

        return null;

    }


    const bestPrice =
        product.bestPrice ||
        {};


    return {

        ...product,


        // =============================================
        // INFORMACIÓN COMERCIAL
        // =============================================

        price:
            bestPrice.price ??
            null,


        currency:
            bestPrice.currency ??
            "PEN",


        // =============================================
        // TIENDA
        // =============================================

        storeId:
            bestPrice.storeId ??
            null,


        storeName:
            bestPrice.storeName ??
            null,


        // =============================================
        // DISPONIBILIDAD
        // =============================================

        availability:
            bestPrice.availability ??
            bestPrice.stockStatus ??
            null,


        // =============================================
        // URL
        // =============================================

        productUrl:
            bestPrice.productUrl ??
            bestPrice.url ??
            null,


        // =============================================
        // PRECIO COMPLETO
        // =============================================

        bestPrice:
            bestPrice

    };

};


// =========================================================
// NAVEGAR AL BUILDER
// =========================================================

export const navigateToBuilder = (
    navigate,
    product,
    componentType
) => {

    const selectedProduct =
        buildSelectedProduct(
            product
        );


    if (
        !selectedProduct
    ) {

        return;

    }


    console.log(
        "Producto seleccionado:",
        product
    );


    console.log(
        "Producto enviado al Builder:",
        selectedProduct
    );


    navigate(
        "/builder",
        {

            state: {

                selectedProduct,

                componentType

            }

        }
    );

};