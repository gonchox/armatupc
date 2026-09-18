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