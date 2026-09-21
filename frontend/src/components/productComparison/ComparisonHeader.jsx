import { useState, useEffect, useRef } from "react";
import "../../styles/productComparison/ComparisonHeader.css";


function ComparisonHeader({
    product,
    sortOrder,
    setSortOrder
}) {

    const storeCount =
        product?.listings?.length || 0;

    const [isSortOpen, setIsSortOpen] = useState(false);
    const sortRef = useRef(null);

    useEffect(() => {

        const handleClickOutside = (event) => {

            if (
                sortRef.current &&
                !sortRef.current.contains(event.target)
            ) {
                setIsSortOpen(false);
            }

        };

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };

    }, []);


    const sortOptions = [
        {
            value: "default",
            label: "Ordenar por precio"
        },
        {
            value: "asc",
            label: "Menor precio"
        },
        {
            value: "desc",
            label: "Mayor precio"
        }
    ];


    const selectedSort =
        sortOptions.find(
            option => option.value === sortOrder
        ) || sortOptions[0];


    const handleSortSelect = (value) => {

        setSortOrder(value);

        setIsSortOpen(false);

    };


    return (

        <div className="comparison-section-header">


            {/* =================================================
                TITLE
            ================================================= */}

            <div className="comparison-section-heading">

                <div className="comparison-section-icon">

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="29"
                        height="29"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
                        <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
                        />
                        <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
                    </svg>

                </div>


                <div>

                    <h2>
                        Comparar precios
                    </h2>

                    <p>
                        Encontramos{" "}
                        <strong>
                            {storeCount}
                        </strong>{" "}
                        {storeCount === 1
                            ? "tienda"
                            : "tiendas"
                        }{" "}
                        para este producto.
                    </p>

                </div>

            </div>


            {/* =================================================
                CUSTOM SORT DROPDOWN
            ================================================= */}

            <div
                className="comparison-sort-wrapper"
                ref={sortRef}
            >

                <button
                    type="button"
                    className={`comparison-sort ${isSortOpen
                            ? "is-open"
                            : ""
                        }`}
                    onClick={() =>
                        setIsSortOpen(
                            previous => !previous
                        )
                    }
                >

                    <span>
                        {selectedSort.label}
                    </span>

                    <svg
                        className={`comparison-sort-arrow ${isSortOpen
                                ? "rotate"
                                : ""
                            }`}
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="m6 9 6 6 6-6" />
                    </svg>

                </button>


                {isSortOpen && (

                    <div className="comparison-sort-dropdown">

                        {sortOptions.map(option => (

                            <button
                                type="button"
                                key={option.value}
                                className={`comparison-sort-option ${sortOrder === option.value
                                        ? "selected"
                                        : ""
                                    }`}
                                onClick={() =>
                                    handleSortSelect(
                                        option.value
                                    )
                                }
                            >

                                <span>
                                    {option.label}
                                </span>


                                {sortOrder === option.value && (

                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="m5 12 4 4L19 6" />
                                    </svg>

                                )}

                            </button>

                        ))}

                    </div>

                )}

            </div>

        </div>

    );

}


export default ComparisonHeader;