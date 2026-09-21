import "../../../styles/productComparison/priceHistory/PriceHistoryChart.css";
import {
    AreaChart,
    Area,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";


// =========================================================
// TOOLTIP
// =========================================================

function PriceHistoryTooltip({
    active,
    payload,
    label
}) {

    if (
        !active ||
        !payload ||
        !payload.length
    ) {

        return null;

    }


    const price =
        Number(
            payload[0].value
        ).toFixed(2);


    const date =
        new Date(
            label
        ).toLocaleDateString(
            "es-PE",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );


    return (

        <div
            className="history-tooltip"
        >

            <div
                className="history-tooltip-price"
            >

                <span
                    className="history-tooltip-dot"
                />

                S/ {price}

            </div>


            <div
                className="history-tooltip-date"
            >
                {date}
            </div>

        </div>

    );

}


// =========================================================
// CHART
// =========================================================

function PriceHistoryChart({
    data,
    chartDomain
}) {

    if (
        !data ||
        !data.length
    ) {

        return (

            <div
                className="chart-container"
            >

                <div
                    className="chart-empty"
                >
                    No existen registros para este período.
                </div>

            </div>

        );

    }


    return (

        <div
            className="chart-container"
        >

            <ResponsiveContainer
                width="100%"
                height="100%"
            >

                <AreaChart

                    data={
                        data
                    }

                    margin={{
                        top: 20,
                        right: 20,
                        left: 10,
                        bottom: 20
                    }}

                >

                    <defs>

                        <linearGradient

                            id="priceHistoryGradient"

                            x1="0"
                            y1="0"

                            x2="0"
                            y2="1"

                        >

                            <stop
                                offset="0%"
                                stopColor="#4f8df7"
                                stopOpacity={0.25}
                            />

                            <stop
                                offset="100%"
                                stopColor="#4f8df7"
                                stopOpacity={0.02}
                            />

                        </linearGradient>

                    </defs>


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
                                        day: "2-digit",
                                        month: "short"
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
                        content={
                            <PriceHistoryTooltip />
                        }
                    />


                    <Area

                        type="monotone"

                        dataKey="price"

                        stroke="none"

                        fill="url(#priceHistoryGradient)"

                    />


                    <Line

                        type="monotone"

                        dataKey="price"

                        stroke="#2864e6"

                        strokeWidth={3}

                        dot={{
                            r: 4,
                            strokeWidth: 2,
                            stroke: "#2864e6",
                            fill: "#ffffff"
                        }}

                        activeDot={{
                            r: 7,
                            strokeWidth: 3,
                            stroke: "#ffffff",
                            fill: "#2864e6"
                        }}

                    />

                </AreaChart>

            </ResponsiveContainer>

        </div>

    );

}


export default PriceHistoryChart;