import PriceHistoryStatCard
    from "./PriceHistoryStatCard";

import "../../../styles/productComparison/priceHistory/PriceHistoryStats.css";


function PriceHistoryStats({
    selectedStore,
    storeHistory
}) {

    if (
        !selectedStore?.stats
    ) {

        return null;

    }


    const stats =
        selectedStore.stats;


    // =====================================================
    // ÚLTIMO REGISTRO
    // =====================================================

    const currentHistory =
        storeHistory.length
            ? storeHistory[
            storeHistory.length - 1
            ]
            : null;


    // =====================================================
    // PRECIO MÍNIMO
    // =====================================================

    const minimumHistory =
        storeHistory.length
            ? storeHistory.reduce(
                (
                    min,
                    item
                ) =>
                    Number(
                        item.price
                    ) <
                        Number(
                            min.price
                        )
                        ? item
                        : min,
                storeHistory[0]
            )
            : null;


    // =====================================================
    // PRECIO MÁXIMO
    // =====================================================

    const maximumHistory =
        storeHistory.length
            ? storeHistory.reduce(
                (
                    max,
                    item
                ) =>
                    Number(
                        item.price
                    ) >
                        Number(
                            max.price
                        )
                        ? item
                        : max,
                storeHistory[0]
            )
            : null;


    // =====================================================
    // FORMATEAR FECHA
    // =====================================================

    const formatDate = (
        item
    ) => {

        if (
            !item?.date
        ) {

            return null;

        }


        return new Date(
            item.date
        ).toLocaleDateString(
            "es-PE",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    };


    const variationValue =
        Number(
            stats.variationPercent
        );


    const variationClass =
        variationValue < 0
            ? "variation-negative"
            : variationValue > 0
                ? "variation-positive"
                : "variation-neutral";


    return (

        <div
            className="price-stats"
        >

            <PriceHistoryStatCard

                type="current"

                label="Precio actual"

                value={`S/ ${Number(
                    stats.currentPrice
                ).toFixed(2)}`}

                secondary={
                    currentHistory
                        ? formatDate(
                            currentHistory
                        )
                        : null
                }

            />


            <PriceHistoryStatCard

                type="minimum"

                label="Precio mínimo"

                value={`S/ ${Number(
                    stats.minimumPrice
                ).toFixed(2)}`}

                secondary={
                    minimumHistory
                        ? formatDate(
                            minimumHistory
                        )
                        : null
                }

            />


            <PriceHistoryStatCard

                type="maximum"

                label="Precio máximo"

                value={`S/ ${Number(
                    stats.maximumPrice
                ).toFixed(2)}`}

                secondary={
                    maximumHistory
                        ? formatDate(
                            maximumHistory
                        )
                        : null
                }

            />


            <PriceHistoryStatCard

                type="average"

                label="Promedio"

                value={`S/ ${Number(
                    stats.averagePrice
                ).toFixed(2)}`}

                secondary="Promedio del historial"

            />


            <PriceHistoryStatCard

                type="variation"

                label="Variación"

                value={`${variationValue > 0
                    ? "+"
                    : ""
                    }${variationValue.toFixed(2)}%`}

                secondary="Variación del historial"

                variation={
                    variationClass
                }

            />

        </div>

    );

}


export default PriceHistoryStats;