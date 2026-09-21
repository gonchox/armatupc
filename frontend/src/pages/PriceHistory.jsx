import {
    useEffect,
    useMemo,
    useState
} from "react";

import {
    getPriceHistory
} from "../services/productService";

import PriceHistoryHeader
    from "../components/productComparison/priceHistory/PriceHistoryHeader";

import PriceHistoryStoreSelector
    from "../components/productComparison/priceHistory/PriceHistoryStoreSelector";

import PriceHistoryStats
    from "../components/productComparison/priceHistory/PriceHistoryStats";

import PriceHistoryPeriod
    from "../components/productComparison/priceHistory/PriceHistoryPeriod";

import PriceHistoryChart
    from "../components/productComparison/priceHistory/PriceHistoryChart";

import PriceHistoryBenefits
    from "../components/productComparison/priceHistory/PriceHistoryBenefits";

import "../styles/PriceHistory.css";


// =========================================================
// PRICE HISTORY
// =========================================================

function PriceHistory({
    slug
}) {

    const [
        data,
        setData
    ] = useState(null);


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        error,
        setError
    ] = useState(false);


    const [
        period,
        setPeriod
    ] = useState("all");


    const [
        selectedStoreId,
        setSelectedStoreId
    ] = useState(null);


    // =====================================================
    // OBTENER HISTORIAL
    // =====================================================

    useEffect(() => {

        const loadHistory = async () => {

            try {

                setLoading(true);

                setError(false);


                const response =
                    await getPriceHistory(
                        slug
                    );


                setData(
                    response
                );


                if (
                    response?.stores?.length > 0
                ) {

                    setSelectedStoreId(
                        String(
                            response.stores[0].listingId
                        )
                    );

                }

            } catch (err) {

                console.error(
                    "Error obteniendo historial:",
                    err
                );

                setError(true);

            } finally {

                setLoading(false);

            }

        };


        if (slug) {

            loadHistory();

        }

    }, [
        slug
    ]);


    // =====================================================
    // TIENDA SELECCIONADA
    // =====================================================

    const selectedStore =
        useMemo(() => {

            if (
                !data?.stores ||
                data.stores.length === 0
            ) {

                return null;

            }


            if (
                selectedStoreId === null ||
                selectedStoreId === undefined ||
                selectedStoreId === ""
            ) {

                return data.stores[0];

            }


            return (
                data.stores.find(
                    store =>
                        String(
                            store.listingId
                        ) ===
                        String(
                            selectedStoreId
                        )
                ) ||
                data.stores[0]
            );

        }, [
            data,
            selectedStoreId
        ]);


    // =====================================================
    // HISTORIAL DE LA TIENDA
    // =====================================================

    const storeHistory =
        useMemo(() => {

            if (
                !selectedStore
            ) {

                return [];

            }


            return (
                selectedStore.history || []
            )
                .map(
                    item => {

                        const date =
                            new Date(
                                item.scrapedAt
                            );

                        return {

                            ...item,

                            date,

                            timestamp:
                                date.getTime()

                        };

                    }
                )
                .filter(
                    item =>
                        !Number.isNaN(
                            item.timestamp
                        )
                )
                .sort(
                    (
                        a,
                        b
                    ) =>
                        a.timestamp -
                        b.timestamp
                );

        }, [
            selectedStore
        ]);


    // =====================================================
    // FILTRAR POR PERÍODO
    // =====================================================

    const filteredHistory =
        useMemo(() => {

            if (
                period === "all"
            ) {

                return storeHistory;

            }


            const now =
                new Date();


            const days =
                period === "24h"
                    ? 1
                    : period === "7d"
                        ? 7
                        : 30;


            const limit =
                new Date(
                    now.getTime() -
                    (
                        days *
                        24 *
                        60 *
                        60 *
                        1000
                    )
                );


            return storeHistory.filter(
                item =>
                    item.date >= limit
            );

        }, [
            storeHistory,
            period
        ]);


    // =====================================================
    // RANGO DEL EJE Y
    // =====================================================

    const chartDomain =
        useMemo(() => {

            if (
                !filteredHistory.length
            ) {

                return [
                    0,
                    100
                ];

            }


            const prices =
                filteredHistory
                    .map(
                        item =>
                            Number(
                                item.price
                            )
                    )
                    .filter(
                        price =>
                            Number.isFinite(
                                price
                            )
                    );


            if (
                !prices.length
            ) {

                return [
                    0,
                    100
                ];

            }


            const min =
                Math.min(
                    ...prices
                );


            const max =
                Math.max(
                    ...prices
                );


            if (
                min === max
            ) {

                const padding =
                    Math.max(
                        min * 0.15,
                        10
                    );


                return [

                    Math.max(
                        0,
                        min - padding
                    ),

                    max + padding

                ];

            }


            const difference =
                max - min;


            const padding =
                difference * 0.08;


            return [

                Math.max(
                    0,
                    min - padding
                ),

                max + padding

            ];

        }, [
            filteredHistory
        ]);


    // =====================================================
    // LOADING
    // =====================================================

    if (
        loading
    ) {

        return (

            <section
                className="price-history"
            >

                <div
                    className="price-history-loading"
                >
                    Cargando historial de precios...
                </div>

            </section>

        );

    }


    // =====================================================
    // ERROR
    // =====================================================

    if (
        error ||
        !data
    ) {

        return (

            <section
                className="price-history"
            >

                <div
                    className="price-history-error"
                >
                    No se pudo obtener el historial de precios.
                </div>

            </section>

        );

    }


    // =====================================================
    // SIN TIENDAS
    // =====================================================

    if (
        !data.stores ||
        data.stores.length === 0
    ) {

        return (

            <section
                className="price-history"
            >

                <div
                    className="price-history-error"
                >
                    No existen tiendas con historial de precios.
                </div>

            </section>

        );

    }


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <section
            className="price-history"
        >

            {/* =================================================
                HEADER
            ================================================= */}

            <div
                className="history-top"
            >

                <PriceHistoryHeader />


                <PriceHistoryStoreSelector

                    stores={
                        data.stores
                    }

                    selectedStore={
                        selectedStore
                    }

                    onStoreChange={
                        setSelectedStoreId
                    }

                />

            </div>


            <div
                className="history-divider"
            />


            {selectedStore && (

                <div
                    className="history-store"
                >

                    {/* =================================================
                        TIENDA
                    ================================================= */}

                    <div
                        className="selected-history-store"
                    >

                        <span
                            className="section-label"
                        >
                            TIENDA
                        </span>


                        <h3
                            className="history-store-name"
                        >
                            {
                                selectedStore.storeName
                            }
                        </h3>

                    </div>


                    {/* =================================================
                        ESTADÍSTICAS
                    ================================================= */}

                    <PriceHistoryStats

                        selectedStore={
                            selectedStore
                        }

                        storeHistory={
                            storeHistory
                        }

                    />


                    {/* =================================================
                        PERÍODO
                    ================================================= */}

                    <PriceHistoryPeriod

                        period={
                            period
                        }

                        onPeriodChange={
                            setPeriod
                        }

                    />


                    {/* =================================================
                        GRÁFICO
                    ================================================= */}

                    <PriceHistoryChart

                        data={
                            filteredHistory
                        }

                        chartDomain={
                            chartDomain
                        }

                    />


                    {/* =================================================
                        BENEFICIOS
                    ================================================= */}

                    <PriceHistoryBenefits />

                </div>

            )}

        </section>

    );

}


export default PriceHistory;