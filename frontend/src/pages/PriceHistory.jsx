import {
    useEffect,
    useMemo,
    useState
} from "react";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import {
    getPriceHistory
} from "../services/productService";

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


    // =====================================================
    // TIENDA SELECCIONADA
    // =====================================================

    const [
        selectedStoreId,
        setSelectedStoreId
    ] = useState(null);


    // =====================================================
    // OBTENER HISTORIAL
    // =====================================================

    useEffect(() => {

        const loadHistory =
            async () => {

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


                    // =====================================
                    // SELECCIONAR PRIMERA TIENDA
                    // =====================================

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

                    setError(
                        true
                    );

                } finally {

                    setLoading(
                        false
                    );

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


            // =============================================
            // SI NO HAY TIENDA SELECCIONADA
            // =============================================

            if (
                selectedStoreId === null ||
                selectedStoreId === undefined ||
                selectedStoreId === ""
            ) {

                return data.stores[0];

            }


            // =============================================
            // BUSCAR TIENDA
            // =============================================

            const store =
                data.stores.find(
                    store =>
                        String(
                            store.listingId
                        ) ===
                        String(
                            selectedStoreId
                        )
                );


            return (
                store ||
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
                    item => ({

                        ...item,

                        date:
                            new Date(
                                item.scrapedAt
                            ),

                        timestamp:
                            new Date(
                                item.scrapedAt
                            ).getTime()

                    })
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
                    days *
                    24 *
                    60 *
                    60 *
                    1000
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
                filteredHistory.map(
                    item =>
                        Number(
                            item.price
                        )
                );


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
                className="history-header"
            >

                <div>

                    <span
                        className="section-label"
                    >

                        EVOLUCIÓN

                    </span>


                    <h2>

                        Historial de precios

                    </h2>


                    <p>

                        Revisa cómo ha cambiado el precio del producto.

                    </p>

                </div>


                {/* =================================================
                    SELECTOR DE TIENDA
                ================================================= */}

                <div
                    className="store-selector-container"
                >

                    <label
                        htmlFor="history-store"
                        className="store-selector-label"
                    >

                        Tienda

                    </label>


                    <select

                        id="history-store"

                        className="store-selector"

                        value={
                            selectedStore
                                ? String(
                                    selectedStore.listingId
                                )
                                : ""
                        }

                        onChange={
                            event =>
                                setSelectedStoreId(
                                    event.target.value
                                )
                        }

                    >

                        {
                            data.stores.map(
                                store => (

                                    <option

                                        key={
                                            store.listingId
                                        }

                                        value={
                                            String(
                                                store.listingId
                                            )
                                        }

                                    >

                                        {
                                            store.storeName
                                        }

                                    </option>

                                )
                            )
                        }

                    </select>

                </div>

            </div>


            <div
                className="history-divider"
            ></div>


            {/* =================================================
                TIENDA SELECCIONADA
            ================================================= */}

            {
                selectedStore && (

                    <div
                        className="history-store"
                    >


                        {/* =================================================
                            NOMBRE TIENDA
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

                        <div
                            className="price-stats"
                        >

                            <div
                                className="stat-card"
                            >

                                <span>
                                    Precio actual
                                </span>

                                <strong>

                                    S/{" "}

                                    {
                                        Number(
                                            selectedStore.stats.currentPrice
                                        ).toFixed(2)
                                    }

                                </strong>

                            </div>


                            <div
                                className="stat-card"
                            >

                                <span>
                                    Precio mínimo
                                </span>

                                <strong>

                                    S/{" "}

                                    {
                                        Number(
                                            selectedStore.stats.minimumPrice
                                        ).toFixed(2)
                                    }

                                </strong>

                            </div>


                            <div
                                className="stat-card"
                            >

                                <span>
                                    Precio máximo
                                </span>

                                <strong>

                                    S/{" "}

                                    {
                                        Number(
                                            selectedStore.stats.maximumPrice
                                        ).toFixed(2)
                                    }

                                </strong>

                            </div>


                            <div
                                className="stat-card"
                            >

                                <span>
                                    Promedio
                                </span>

                                <strong>

                                    S/{" "}

                                    {
                                        Number(
                                            selectedStore.stats.averagePrice
                                        ).toFixed(2)
                                    }

                                </strong>

                            </div>


                            <div
                                className="stat-card"
                            >

                                <span>
                                    Variación
                                </span>

                                <strong

                                    className={

                                        Number(
                                            selectedStore.stats.variationPercent
                                        ) < 0

                                            ? "variation-negative"

                                            : Number(
                                                selectedStore.stats.variationPercent
                                            ) > 0

                                                ? "variation-positive"

                                                : "variation-neutral"

                                    }

                                >

                                    {
                                        Number(
                                            selectedStore.stats.variationPercent
                                        ) > 0
                                            ? "+"
                                            : ""
                                    }

                                    {
                                        Number(
                                            selectedStore.stats.variationPercent
                                        ).toFixed(2)
                                    }

                                    %

                                </strong>

                            </div>

                        </div>


                        {/* =================================================
                            PERIOD
                        ================================================= */}

                        <div
                            className="history-toolbar"
                        >

                            <span
                                className="period-title"
                            >

                                Período

                            </span>


                            <div
                                className="period-buttons"
                            >

                                <button

                                    className={
                                        period === "24h"
                                            ? "active"
                                            : ""
                                    }

                                    onClick={() =>
                                        setPeriod(
                                            "24h"
                                        )
                                    }

                                >

                                    24 horas

                                </button>


                                <button

                                    className={
                                        period === "7d"
                                            ? "active"
                                            : ""
                                    }

                                    onClick={() =>
                                        setPeriod(
                                            "7d"
                                        )
                                    }

                                >

                                    7 días

                                </button>


                                <button

                                    className={
                                        period === "30d"
                                            ? "active"
                                            : ""
                                    }

                                    onClick={() =>
                                        setPeriod(
                                            "30d"
                                        )
                                    }

                                >

                                    30 días

                                </button>


                                <button

                                    className={
                                        period === "all"
                                            ? "active"
                                            : ""
                                    }

                                    onClick={() =>
                                        setPeriod(
                                            "all"
                                        )
                                    }

                                >

                                    Todo

                                </button>

                            </div>

                        </div>


                        {/* =================================================
                            CHART
                        ================================================= */}

                        <div
                            className="chart-container"
                        >

                            {
                                filteredHistory.length === 0

                                    ? (

                                        <div
                                            className="chart-empty"
                                        >

                                            No existen registros para este período.

                                        </div>

                                    )

                                    : (

                                        <ResponsiveContainer
                                            width="100%"
                                            height={420}
                                        >

                                            <LineChart

                                                data={
                                                    filteredHistory
                                                }

                                                margin={{

                                                    top: 20,

                                                    right: 20,

                                                    left: 10,

                                                    bottom: 20

                                                }}

                                            >

                                                <CartesianGrid
                                                    strokeDasharray="4 4"
                                                />


                                                <XAxis

                                                    dataKey="timestamp"

                                                    type="number"

                                                    scale="time"

                                                    domain={[

                                                        "dataMin",

                                                        "dataMax"

                                                    ]}

                                                    tickFormatter={
                                                        value =>
                                                            new Date(
                                                                value
                                                            ).toLocaleDateString(
                                                                "es-PE",
                                                                {

                                                                    day:
                                                                        "2-digit",

                                                                    month:
                                                                        "short"

                                                                }
                                                            )
                                                    }

                                                />


                                                <YAxis

                                                    domain={
                                                        chartDomain
                                                    }

                                                    tickFormatter={
                                                        value =>
                                                            `S/ ${Number(
                                                                value
                                                            ).toFixed(0)}`
                                                    }

                                                />


                                                <Tooltip

                                                    labelFormatter={
                                                        value =>
                                                            new Date(
                                                                value
                                                            ).toLocaleString(
                                                                "es-PE",
                                                                {

                                                                    day:
                                                                        "2-digit",

                                                                    month:
                                                                        "long",

                                                                    year:
                                                                        "numeric",

                                                                    hour:
                                                                        "2-digit",

                                                                    minute:
                                                                        "2-digit"

                                                                }
                                                            )
                                                    }

                                                    formatter={
                                                        value => [

                                                            `S/ ${Number(
                                                                value
                                                            ).toFixed(2)}`,

                                                            "Precio"

                                                        ]
                                                    }

                                                />


                                                <Line

                                                    type="monotone"

                                                    dataKey="price"

                                                    stroke="#2864e6"

                                                    strokeWidth={3}

                                                    dot={{

                                                        r: 4,

                                                        strokeWidth: 2,

                                                        fill: "#ffffff"

                                                    }}

                                                    activeDot={{

                                                        r: 7

                                                    }}

                                                />

                                            </LineChart>

                                        </ResponsiveContainer>

                                    )
                            }

                        </div>

                    </div>

                )
            }

        </section>

    );

}


export default PriceHistory;