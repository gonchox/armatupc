import axios from "axios";

const API_URL = "http://localhost:8080/api";

export const searchProducts = async (query) => {

    const response = await axios.get(
        `${API_URL}/v1/products/search`,
        {
            params: {
                query: query
            }
        }
    );

    return response.data.data;
};

export const getProductComparison = async (slug) => {

    const response = await axios.get(
        `${API_URL}/products/${slug}/comparison`
    );

    return response.data;
};

export const getPriceHistory = async (slug) => {
    const response = await axios.get(
        `${API_URL}/products/${slug}/price-history`
    );

    return response.data;
};

export const getFeaturedProducts = async () => {

    const response = await axios.get(
        `${API_URL}/v1/products/featured`
    );

    return response.data.data;
};

export const getBestPrice = async (productId) => {
    const response = await axios.get(
        `${API_URL}/v1/products/${productId}/best-price`
    );

    return response.data.data;
};

export const getBestPrices = async (productIds) => {

    if (
        !Array.isArray(productIds) ||
        productIds.length === 0
    ) {
        return [];
    }

    const response = await axios.get(
        `${API_URL}/v1/products/best-prices`,
        {
            params: {
                productIds
            },
            paramsSerializer: {
                indexes: null
            }
        }
    );

    return response.data.data;
};

export const getCategories = async () => {

    const response = await axios.get(
        `${API_URL}/v1/categories`
    );

    return response.data.data;
};

export const getProductsByCategoryWithDetails = async ({
    category,
    query = "",
    page = 0,
    size = 20,
    sort = "name",
    direction = "asc"
}) => {

    const response = await axios.get(
        `${API_URL}/v1/products/with-details`,
        {
            params: {
                category,
                query: query || undefined,
                page,
                size,
                sort,
                direction
            }
        }
    );

    return response.data.data;
};


export const getProductsByCategory = async ({
    category,
    query = "",
    page = 0,
    size = 20,
    sort = "name",
    direction = "asc"
}) => {

    const response = await axios.get(
        `${API_URL}/v1/products`,
        {
            params: {
                category,
                query: query || undefined,
                page,
                size,
                sort,
                direction
            }
        }
    );

    return response.data.data;
};

export const getProducts = async ({
    query = "",
    page = 0,
    size = 20,
    sort = "name",
    direction = "asc"
}) => {

    const response = await axios.get(
        `${API_URL}/v1/products`,
        {
            params: {
                query: query || undefined,
                page,
                size,
                sort,
                direction
            }
        }
    );

    return response.data.data;
};