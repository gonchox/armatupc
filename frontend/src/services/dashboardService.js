import api from "./api";


export const getDashboardStatistics = async () => {

    const response = await api.get(
        "v1/dashboard/statistics"
    );

    return response.data;
};


export const getLatestProducts = async () => {

    const response = await api.get(
        "v1/dashboard/latest-products"
    );

    return response.data;
};


export const getBestDeals = async () => {

    const response = await api.get(
        "v1/dashboard/best-deals"
    );

    return response.data;
};


export const getRecentPriceDrops = async () => {

    const response = await api.get(
        "v1/dashboard/recent-price-drops"
    );

    return response.data;
};


/* =========================================================
   PRODUCTS
========================================================= */

export const getProducts = async ({
    query = "",
    category = null,
    brand = null,
    minPrice = null,
    maxPrice = null,
    available = false,
    page = 0,
    size = 20,
    sort = "name",
    direction = "asc"
} = {}) => {

    const response = await api.get(
        "v1/products",
        {
            params: {

                query:
                    query || undefined,

                category:
                    category !== null
                        ? category
                        : undefined,

                brand:
                    brand !== null
                        ? brand
                        : undefined,

                minPrice:
                    minPrice !== null
                        ? minPrice
                        : undefined,

                maxPrice:
                    maxPrice !== null
                        ? maxPrice
                        : undefined,

                available:
                    available
                        ? true
                        : undefined,

                page,
                size,
                sort,
                direction
            }
        }
    );

    return response.data.data;
};