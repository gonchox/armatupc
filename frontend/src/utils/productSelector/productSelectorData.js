// =========================================================
// PRODUCT SELECTOR DATA
// =========================================================

import {
    getCategories,
    getProductsByCategory,
    getBestPrice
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

    const productsWithPrices = await Promise.all(

        productsList.map(
            async (
                product
            ) => {

                try {

                    const bestPrice =
                        await getBestPrice(
                            product.id
                        );

                    console.log(
                        `Mejor precio de ${product.name}:`,
                        bestPrice
                    );

                    return {

                        ...product,

                        bestPrice

                    };

                } catch (
                error
                ) {

                    console.error(
                        `Error obteniendo precio de ${product.name}:`,
                        error
                    );

                    return {

                        ...product,

                        bestPrice: null

                    };

                }

            }
        )

    );

    // =========================================================
    // FILTRAR PRODUCTOS SIN UNA OFERTA VÁLIDA
    // =========================================================

    return productsWithPrices.filter(
        product =>
            product.bestPrice !== null &&
            product.bestPrice !== undefined
    );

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

        const data =
            await getProductsByCategory({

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