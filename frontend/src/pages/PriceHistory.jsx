import { useEffect, useMemo, useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import { getPriceHistory } from "../services/productService";
import "../styles/PriceHistory.css";

function PriceHistory({ slug }) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [period, setPeriod] = useState("all");

    useEffect(() => {
        const loadHistory = async () => {
            try {
                setLoading(true);

                const response = await getPriceHistory(slug);

                setData(response);
            } catch (err) {
                console.error("Error obteniendo historial:", err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            loadHistory();
        }
    }, [slug]);

    /*
     * Convertimos todos los registros de todas las tiendas
     * a un solo arreglo para trabajar con el gráfico.
     */
    const history = useMemo(() => {
        if (!data?.stores) {
            return [];
        }

        return data.stores.flatMap((store) =>
            (store.history || []).map((item) => ({
                ...item,
                storeName: store.storeName,
                date: new Date(item.scrapedAt),
            }))
        );
    }, [data]);

    /*
     * Filtrado por período.
     */
    const filteredHistory = useMemo(() => {
        if (period === "all") {
            return history;
        }

        const now = new Date();

        const days =
            period === "24h"
                ? 1
                : period === "7d"
                    ? 7
                    : 30;

        const limit = new Date(
            now.getTime() - days * 24 * 60 * 60 * 1000
        );

        return history.filter(
            (item) => item.date >= limit
        );
    }, [history, period]);

    /*
     * Datos preparados para Recharts.
     *
     * Usamos timestamp para que XAxis pueda trabajar
     * correctamente con fechas.
     */
    const chartData = useMemo(() => {
        return filteredHistory
            .map((item) => ({
                ...item,
                timestamp: item.date.getTime(),
            }))
            .sort((a, b) => a.timestamp - b.timestamp);
    }, [filteredHistory]);

    /*
     * Calculamos el rango visual del eje Y.
     *
     * Esto evita que un precio histórico extremadamente alto
     * aplaste todos los precios actuales en la parte inferior.
     */
    const chartDomain = useMemo(() => {
        if (!chartData.length) {
            return [0, 100];
        }

        const prices = chartData.map(
            (item) => Number(item.price)
        );

        const min = Math.min(...prices);
        const max = Math.max(...prices);

        if (min === max) {
            const padding = Math.max(min * 0.15, 10);

            return [
                Math.max(0, min - padding),
                max + padding,
            ];
        }

        const difference = max - min;

        /*
         * Cuando existe una diferencia muy grande,
         * damos un poco más de espacio al rango.
         */
        const padding = difference * 0.08;

        return [
            Math.max(0, min - padding),
            max + padding,
        ];
    }, [chartData]);

    if (loading) {
        return (
            <section className="price-history">
                <div className="price-history-loading">
                    Cargando historial de precios...
                </div>
            </section>
        );
    }

    if (error || !data) {
        return (
            <section className="price-history">
                <div className="price-history-error">
                    No se pudo obtener el historial de precios.
                </div>
            </section>
        );
    }

    return (
        <section className="price-history">

            {/* HEADER */}

            <div className="history-header">

                <div>
                    <span className="section-label">
                        EVOLUCIÓN
                    </span>

                    <h2>
                        Historial de precios
                    </h2>

                    <p>
                        Revisa cómo ha cambiado el precio del producto.
                    </p>
                </div>

            </div>

            <div className="history-divider"></div>

            {/* STORES */}

            {data.stores?.map((store) => {

                const storeHistory =
                    store.history || [];

                const storeChartData = storeHistory
                    .map((item) => ({
                        ...item,
                        date: new Date(item.scrapedAt),
                        timestamp: new Date(
                            item.scrapedAt
                        ).getTime(),
                    }))
                    .sort(
                        (a, b) =>
                            a.timestamp - b.timestamp
                    );

                return (
                    <div
                        key={store.listingId}
                        className="history-store"
                    >

                        <span className="section-label">
                            TIENDA
                        </span>

                        <h3 className="history-store-name">
                            {store.storeName}
                        </h3>

                        {/* STATISTICS */}

                        <div className="price-stats">

                            <div className="stat-card">
                                <span>
                                    Precio actual
                                </span>

                                <strong>
                                    S/{" "}
                                    {Number(
                                        store.stats.currentPrice
                                    ).toFixed(2)}
                                </strong>
                            </div>

                            <div className="stat-card">
                                <span>
                                    Precio mínimo
                                </span>

                                <strong>
                                    S/{" "}
                                    {Number(
                                        store.stats.minimumPrice
                                    ).toFixed(2)}
                                </strong>
                            </div>

                            <div className="stat-card">
                                <span>
                                    Precio máximo
                                </span>

                                <strong>
                                    S/{" "}
                                    {Number(
                                        store.stats.maximumPrice
                                    ).toFixed(2)}
                                </strong>
                            </div>

                            <div className="stat-card">
                                <span>
                                    Promedio
                                </span>

                                <strong>
                                    S/{" "}
                                    {Number(
                                        store.stats.averagePrice
                                    ).toFixed(2)}
                                </strong>
                            </div>

                            <div className="stat-card">
                                <span>
                                    Variación
                                </span>

                                <strong
                                    className={
                                        Number(
                                            store.stats.variationPercent
                                        ) < 0
                                            ? "variation-negative"
                                            : Number(
                                                store.stats.variationPercent
                                            ) > 0
                                                ? "variation-positive"
                                                : "variation-neutral"
                                    }
                                >
                                    {Number(
                                        store.stats.variationPercent
                                    ) > 0
                                        ? "+"
                                        : ""}
                                    {Number(
                                        store.stats.variationPercent
                                    ).toFixed(2)}
                                    %
                                </strong>
                            </div>

                        </div>

                        {/* PERIOD */}

                        <div className="history-toolbar">

                            <span className="period-title">
                                Período
                            </span>

                            <div className="period-buttons">

                                <button
                                    className={
                                        period === "24h"
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() =>
                                        setPeriod("24h")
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
                                        setPeriod("7d")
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
                                        setPeriod("30d")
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
                                        setPeriod("all")
                                    }
                                >
                                    Todo
                                </button>

                            </div>

                        </div>

                        {/* CHART */}

                        <div className="chart-container">

                            {storeChartData.length === 0 ? (

                                <div className="chart-empty">
                                    No existen registros para este período.
                                </div>

                            ) : (

                                <ResponsiveContainer
                                    width="100%"
                                    height={420}
                                >

                                    <LineChart
                                        data={
                                            period === "all"
                                                ? storeChartData
                                                : chartData.filter(
                                                    (item) =>
                                                        item.storeName ===
                                                        store.storeName
                                                )
                                        }
                                        margin={{
                                            top: 20,
                                            right: 20,
                                            left: 10,
                                            bottom: 20,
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
                                                "dataMax",
                                            ]}
                                            tickFormatter={(value) =>
                                                new Date(
                                                    value
                                                ).toLocaleDateString(
                                                    "es-PE",
                                                    {
                                                        day: "2-digit",
                                                        month: "short",
                                                    }
                                                )
                                            }
                                        />

                                        <YAxis
                                            domain={chartDomain}
                                            tickFormatter={(value) =>
                                                `S/ ${Number(
                                                    value
                                                ).toFixed(0)}`
                                            }
                                        />

                                        <Tooltip
                                            labelFormatter={(value) =>
                                                new Date(
                                                    value
                                                ).toLocaleString(
                                                    "es-PE",
                                                    {
                                                        day: "2-digit",
                                                        month: "long",
                                                        year: "numeric",
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    }
                                                )
                                            }
                                            formatter={(value) => [
                                                `S/ ${Number(
                                                    value
                                                ).toFixed(2)}`,
                                                "Precio",
                                            ]}
                                        />

                                        <Line
                                            type="monotone"
                                            dataKey="price"
                                            stroke="#2864e6"
                                            strokeWidth={3}
                                            dot={{
                                                r: 4,
                                                strokeWidth: 2,
                                                fill: "#ffffff",
                                            }}
                                            activeDot={{
                                                r: 7,
                                            }}
                                        />

                                    </LineChart>

                                </ResponsiveContainer>

                            )}

                        </div>

                    </div>
                );
            })}

        </section>
    );
}

export default PriceHistory;