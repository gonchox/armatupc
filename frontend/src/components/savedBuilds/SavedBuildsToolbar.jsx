import {
    useState
} from "react";


function SavedBuildsToolbar({
    searchTerm,
    onSearchChange,
    sortBy,
    onSortChange,
    viewMode,
    onViewModeChange
}) {

    const [
        showSortMenu,
        setShowSortMenu
    ] = useState(false);


    const sortOptions = {

        recent:
            "Más reciente",

        priceLow:
            "Precio más bajo",

        priceHigh:
            "Precio más alto"

    };


    return (

        <section className="saved-builds-toolbar">


            {/* =================================================
                BUSCADOR
            ================================================= */}

            <div className="saved-builds-search">

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >

                    <circle
                        cx="11"
                        cy="11"
                        r="8"
                    />

                    <path
                        d="m21 21-4.3-4.3"
                    />

                </svg>


                <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) =>
                        onSearchChange(
                            event.target.value
                        )
                    }
                    placeholder="Buscar configuraciones..."
                />

            </div>


            {/* =================================================
                ORDEN
            ================================================= */}

            <div className="saved-builds-sort">

                <span>
                    Ordenar por:
                </span>


                <div className="saved-builds-sort-dropdown">

                    <button
                        type="button"
                        className="saved-builds-sort-button"
                        onClick={() =>
                            setShowSortMenu(
                                (current) =>
                                    !current
                            )
                        }
                    >

                        <span>
                            {
                                sortOptions[
                                sortBy
                                ]
                            }
                        </span>


                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >

                            <path
                                d={
                                    showSortMenu
                                        ? "m6 15 6-6 6 6"
                                        : "m6 9 6 6 6-6"
                                }
                            />

                        </svg>

                    </button>


                    {/* =================================================
                        MENU
                    ================================================= */}

                    {
                        showSortMenu && (

                            <div className="saved-builds-sort-menu">


                                {/* =================================================
                                    MÁS RECIENTE
                                ================================================= */}

                                <button
                                    type="button"
                                    className={
                                        sortBy === "recent"
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() => {

                                        onSortChange(
                                            "recent"
                                        );

                                        setShowSortMenu(
                                            false
                                        );

                                    }}
                                >

                                    <span>
                                        Más reciente
                                    </span>


                                    {
                                        sortBy === "recent" && (

                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >

                                                <polyline
                                                    points="20 6 9 17 4 12"
                                                />

                                            </svg>

                                        )
                                    }

                                </button>


                                {/* =================================================
                                    PRECIO MÁS BAJO
                                ================================================= */}

                                <button
                                    type="button"
                                    className={
                                        sortBy === "priceLow"
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() => {

                                        onSortChange(
                                            "priceLow"
                                        );

                                        setShowSortMenu(
                                            false
                                        );

                                    }}
                                >

                                    <span>
                                        Precio más bajo
                                    </span>


                                    {
                                        sortBy === "priceLow" && (

                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >

                                                <polyline
                                                    points="20 6 9 17 4 12"
                                                />

                                            </svg>

                                        )
                                    }

                                </button>


                                {/* =================================================
                                    PRECIO MÁS ALTO
                                ================================================= */}

                                <button
                                    type="button"
                                    className={
                                        sortBy === "priceHigh"
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() => {

                                        onSortChange(
                                            "priceHigh"
                                        );

                                        setShowSortMenu(
                                            false
                                        );

                                    }}
                                >

                                    <span>
                                        Precio más alto
                                    </span>


                                    {
                                        sortBy === "priceHigh" && (

                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >

                                                <polyline
                                                    points="20 6 9 17 4 12"
                                                />

                                            </svg>

                                        )
                                    }

                                </button>


                            </div>

                        )
                    }

                </div>

            </div>


            {/* =================================================
                CAMBIO DE VISTA
            ================================================= */}

            <div className="saved-builds-view-toggle">


                {/* =================================================
                    VISTA CARDS
                ================================================= */}

                <button
                    type="button"
                    className={
                        viewMode === "grid"
                            ? "active"
                            : ""
                    }
                    onClick={() =>
                        onViewModeChange(
                            "grid"
                        )
                    }
                    aria-label="Ver configuraciones en tarjetas"
                    title="Vista de tarjetas"
                >

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >

                        <rect
                            x="3"
                            y="3"
                            width="7"
                            height="7"
                        />

                        <rect
                            x="14"
                            y="3"
                            width="7"
                            height="7"
                        />

                        <rect
                            x="3"
                            y="14"
                            width="7"
                            height="7"
                        />

                        <rect
                            x="14"
                            y="14"
                            width="7"
                            height="7"
                        />

                    </svg>

                </button>


                {/* =================================================
                    VISTA LISTA
                ================================================= */}

                <button
                    type="button"
                    className={
                        viewMode === "list"
                            ? "active"
                            : ""
                    }
                    onClick={() =>
                        onViewModeChange(
                            "list"
                        )
                    }
                    aria-label="Ver configuraciones en lista"
                    title="Vista de lista"
                >

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >

                        <line
                            x1="8"
                            y1="6"
                            x2="21"
                            y2="6"
                        />

                        <line
                            x1="8"
                            y1="12"
                            x2="21"
                            y2="12"
                        />

                        <line
                            x1="8"
                            y1="18"
                            x2="21"
                            y2="18"
                        />

                        <line
                            x1="3"
                            y1="6"
                            x2="3.01"
                            y2="6"
                        />

                        <line
                            x1="3"
                            y1="12"
                            x2="3.01"
                            y2="12"
                        />

                        <line
                            x1="3"
                            y1="18"
                            x2="3.01"
                            y2="18"
                        />

                    </svg>

                </button>


            </div>


        </section>

    );

}


export default SavedBuildsToolbar;