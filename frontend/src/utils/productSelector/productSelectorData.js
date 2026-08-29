// =========================================================
// PRODUCT SELECTOR DATA
// =========================================================

import {
    getCategories,
    getProductsByCategoryWithDetails,
    getBestPrices
} from "../../services/productService";


// =========================================================
// CARGAR MEJORES PRECIOS
// =========================================================

export const loadBestPrices = async (
    productsList
) => {

    if (
        !Array.isArray(productsList) ||
        productsList.length === 0
    ) {
        return [];
    }

    // Obtener los IDs de los productos
    const productIds = productsList.map(
        product => product.id
    );

    // Una sola petición para todos los mejores precios
    const bestPrices = await getBestPrices(
        productIds
    );

    console.log(
        "Mejores precios obtenidos:",
        bestPrices
    );

    // Crear un mapa: productId -> bestPrice
    const bestPriceMap = new Map(
        bestPrices.map(
            listing => [
                listing.productId,
                listing
            ]
        )
    );

    // Combinar productos con sus mejores precios
    const productsWithPrices = productsList
        .map(product => {

            const bestPrice =
                bestPriceMap.get(product.id);

            if (!bestPrice) {
                return null;
            }

            return {
                ...product,
                bestPrice
            };

        })
        .filter(
            product => product !== null
        );

    return productsWithPrices;
};


// =========================================================
// OBTENER CATEGORÍA
// =========================================================

export const findProductCategory = (
    categories,
    slug
) => {

    if (
        !Array.isArray(categories) ||
        !slug
    ) {

        return null;

    }

    return categories.find(

        (
            item
        ) =>

            item.slug
                ?.trim()
                .toLowerCase() ===

            slug
                .trim()
                .toLowerCase()

    ) || null;

};


// =========================================================
// CARGAR PRODUCTOS DE UNA CATEGORÍA
// =========================================================

export const loadCategoryProducts =
    async (
        categoryId,
        query
    ) => {

        if (
            !categoryId
        ) {

            return [];

        }

        // Usar endpoint optimizado
        // Products + Brand + Category
        const data =
            await getProductsByCategoryWithDetails({

                category:
                    categoryId,

                query:
                    query?.trim() ||
                    undefined,

                page:
                    0,

                size:
                    20,

                sort:
                    "name",

                direction:
                    "asc"

            });

        return data?.content || [];

    };


// =========================================================
// CARGA INICIAL COMPLETA
// =========================================================

export const loadProductSelectorData =
    async (
        categorySlug
    ) => {

        const categories =
            await getCategories();

        console.log(
            "Categorías:",
            categories
        );

        const category =
            findProductCategory(
                categories,
                categorySlug
            );

        if (
            !category
        ) {

            throw new Error(

                `No se encontró la categoría "${categorySlug}".`

            );

        }

        console.log(
            "Categoría seleccionada:",
            category
        );

        const products =
            await loadCategoryProducts(
                category.id
            );

        console.log(
            "Productos de categoría:",
            products
        );

        const productsWithPrices =
            await loadBestPrices(
                products
            );

        console.log(
            "Productos disponibles para Builder:",
            productsWithPrices
        );

        return {

            category,

            products:
                productsWithPrices

        };

    };


// =========================================================
// BUSCAR PRODUCTOS
// =========================================================

export const searchProductSelectorProducts =
    async (
        categoryId,
        query
    ) => {

        const products =
            await loadCategoryProducts(
                categoryId,
                query
            );

        console.log(
            "Resultado de búsqueda:",
            products
        );

        return loadBestPrices(
            products
        );

    };