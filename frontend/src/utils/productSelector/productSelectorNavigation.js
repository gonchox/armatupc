// =========================================================
// PRODUCT SELECTOR NAVIGATION
// =========================================================


// =========================================================
// CONSTRUIR PRODUCTO SELECCIONADO
// =========================================================

export const buildSelectedProduct = (
    product,
    selectedOffer = null
) => {

    if (
        !product
    ) {

        return null;

    }


    // =========================================================
    // OFERTA A UTILIZAR
    // =========================================================
    //
    // Si el usuario eligió una oferta:
    //
    //     selectedOffer
    //
    // usamos esa.
    //
    // Si por alguna razón no existe:
    //
    //     product.bestPrice
    //
    // se mantiene como fallback.
    // =========================================================

    const selectedPrice =
        selectedOffer ||
        product.bestPrice ||
        {};


    return {

        ...product,


        // =============================================
        // INFORMACIÓN COMERCIAL
        // =============================================

        price:
            selectedPrice.price ??
            null,


        currency:
            selectedPrice.currency ??
            "PEN",


        // =============================================
        // TIENDA
        // =============================================

        storeId:
            selectedPrice.storeId ??
            null,


        storeName:
            selectedPrice.storeName ??
            null,


        // =============================================
        // DISPONIBILIDAD
        // =============================================

        availability:
            selectedPrice.availability ??
            selectedPrice.stockStatus ??
            selectedPrice.available ??
            null,


        // =============================================
        // STOCK
        // =============================================

        stock:
            selectedPrice.stock ??
            null,


        // =============================================
        // URL
        // =============================================

        productUrl:
            selectedPrice.productUrl ??
            selectedPrice.url ??
            null,


        // =============================================
        // LISTING SELECCIONADO
        // =============================================

        selectedListingId:
            selectedPrice.listingId ??
            null,


        // =============================================
        // OFERTA SELECCIONADA
        // =============================================

        selectedOffer:
            selectedOffer || null,


        // =============================================
        // MEJOR PRECIO ORIGINAL
        // =============================================
        //
        // Conservamos el mejor precio original del
        // producto para que el Builder todavía pueda
        // conocer cuál era la mejor oferta encontrada.
        // =============================================

        bestPrice:
            product.bestPrice || null

    };

};


// =========================================================
// NAVEGAR AL BUILDER
// =========================================================

export const navigateToBuilder = (
    navigate,
    product,
    componentType,
    selectedOffer = null
) => {

    const selectedProduct =
        buildSelectedProduct(
            product,
            selectedOffer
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
        "Oferta seleccionada:",
        selectedOffer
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