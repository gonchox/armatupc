import {
    getSpecificationValue,
    extractNumber
} from "./productSelectorHelpers";


// =========================================================
// OBTENER TIPO DE COLUMNA
// =========================================================

export const getColumnType = (
    key,
    columns
) => {

    if (
        key === "name"
    ) {

        return "text";

    }


    if (
        key === "price"
    ) {

        return "number";

    }


    const column =
        columns.find(

            (
                item
            ) =>
                item.key === key

        );


    return (
        column?.type ||
        "text"
    );

};


// =========================================================
// ORDENAR PRODUCTOS
// =========================================================

export const sortProducts = (
    products,
    sortConfig,
    columns
) => {

    if (
        !sortConfig?.key
    ) {

        return products;

    }


    const type =
        getColumnType(
            sortConfig.key,
            columns
        );


    return [
        ...products
    ].sort(

        (
            a,
            b
        ) => {

            let valueA =
                null;

            let valueB =
                null;


            // =============================================
            // NOMBRE
            // =============================================

            if (
                sortConfig.key ===
                "name"
            ) {

                valueA =
                    a.name ||
                    "";

                valueB =
                    b.name ||
                    "";

            }


            // =============================================
            // PRECIO
            // =============================================

            else if (
                sortConfig.key ===
                "price"
            ) {

                valueA =
                    a.bestPrice?.price != null

                        ? Number(
                            a.bestPrice.price
                        )

                        : null;


                valueB =
                    b.bestPrice?.price != null

                        ? Number(
                            b.bestPrice.price
                        )

                        : null;

            }


            // =============================================
            // SPECIFICATIONS
            // =============================================

            else {

                valueA =
                    getSpecificationValue(
                        a,
                        sortConfig.key
                    );


                valueB =
                    getSpecificationValue(
                        b,
                        sortConfig.key
                    );

            }


            // =============================================
            // VALORES VACÍOS
            // =============================================

            if (

                valueA === null ||

                valueA === undefined ||

                valueA === ""

            ) {

                return 1;

            }


            if (

                valueB === null ||

                valueB === undefined ||

                valueB === ""

            ) {

                return -1;

            }


            // =============================================
            // NÚMEROS
            // =============================================

            if (
                type === "number"
            ) {

                const numberA =
                    extractNumber(
                        valueA
                    );


                const numberB =
                    extractNumber(
                        valueB
                    );


                if (
                    numberA === null
                ) {

                    return 1;

                }


                if (
                    numberB === null
                ) {

                    return -1;

                }


                return (

                    sortConfig.direction ===
                        "asc"

                        ? numberA -
                        numberB

                        : numberB -
                        numberA

                );

            }


            // =============================================
            // TEXTO
            // =============================================

            return (

                sortConfig.direction ===
                    "asc"

                    ? String(
                        valueA
                    ).localeCompare(
                        String(
                            valueB
                        ),
                        "es",
                        {
                            numeric:
                                true,

                            sensitivity:
                                "base"
                        }
                    )

                    : String(
                        valueB
                    ).localeCompare(
                        String(
                            valueA
                        ),
                        "es",
                        {
                            numeric:
                                true,

                            sensitivity:
                                "base"
                        }
                    )

            );

        }

    );

};


// =========================================================
// INDICADOR DE ORDEN
// =========================================================

export const getSortIndicator = (
    key,
    sortConfig
) => {

    if (
        sortConfig?.key !==
        key
    ) {

        return "↕";

    }


    return (

        sortConfig.direction ===
            "asc"

            ? "↑"

            : "↓"

    );

};