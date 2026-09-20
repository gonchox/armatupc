import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import "../styles/Header.css";
import "../styles/ProductsDropdown.css";


function Header() {

    const navigate = useNavigate();
    const location = useLocation();


    // =========================================================
    // VISTA ACTUAL
    // =========================================================

    const isBuilder =
        location.pathname === "/builder";

    const isComparison =
        location.pathname.startsWith("/comparacion");

    const isSavedBuilds =
        location.pathname.startsWith("/configuraciones");

    const isProductSelector =
        location.pathname.startsWith("/builder/seleccionar");

    const isProducts =
        location.pathname.startsWith("/productos");

    const isStatistics =
        location.pathname.startsWith("/estadisticas");


    // =========================================================
    // ESTADOS
    // =========================================================

    const [query, setQuery] = useState("");

    const [menuOpen, setMenuOpen] = useState(false);


    // =========================================================
    // BUSCAR
    // =========================================================

    const handleSearch = (event) => {

        event.preventDefault();

        const value = query.trim();

        if (!value) {
            return;
        }

        navigate(
            `/productos?query=${encodeURIComponent(value)}`
        );

        setMenuOpen(false);

    };


    // =========================================================
    // NAVEGAR
    // =========================================================

    const goTo = (path) => {

        navigate(path);

        setMenuOpen(false);

    };


    // =========================================================
    // HEADER CLASS
    // =========================================================

    const headerClass = [

        "header",

        (
            isBuilder ||
            isProductSelector ||
            isProducts ||
            isStatistics
        )
            ? "header-builder"
            : "",

        isComparison
            ? "header-comparison"
            : "",

        isSavedBuilds
            ? "header-saved-builds"
            : ""

    ]
        .filter(Boolean)
        .join(" ");


    // =========================================================
    // RENDER
    // =========================================================

    return (

        <header className={headerClass}>

            <div className="header-content">


                {/* =================================================
                    LOGO
                ================================================= */}

                <button
                    type="button"
                    className="logo"
                    onClick={() => goTo("/")}
                    aria-label="ArmaTuPC"
                >

                    <img
                        src="/images/logo-final.webp"
                        alt="ArmaTuPC"
                        className="logo-image"
                    />

                </button>


                {/* =================================================
                    NAVEGACIÓN
                ================================================= */}

                <nav className="header-nav">


                    {/* =================================================
                        PRODUCTOS
                    ================================================= */}

                    <div className="products-nav">

                        <button
                            type="button"
                            className={`nav-link products-nav-trigger ${isProducts ||
                                isProductSelector ||
                                isComparison
                                ? "active"
                                : ""
                                }`}
                            onClick={() =>
                                setMenuOpen(
                                    !menuOpen
                                )
                            }
                        >

                            <span>
                                Productos
                            </span>

                            <span className="products-nav-arrow">

                                {menuOpen
                                    ? "▲"
                                    : "▼"
                                }

                            </span>

                        </button>


                        {/* =================================================
                            DROPDOWN
                        ================================================= */}

                        {menuOpen && (

                            <div className="products-dropdown">


                                {/* =================================================
                                    COMPONENTES PRINCIPALES
                                ================================================= */}

                                <div className="products-dropdown-section">

                                    <div className="products-dropdown-heading">

                                        <span className="products-dropdown-label">
                                            COMPONENTES PRINCIPALES
                                        </span>

                                        <p>
                                            Las piezas esenciales para armar tu PC
                                        </p>

                                    </div>


                                    <div className="products-main-grid">


                                        {/* CPU */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/builder/seleccionar/cpu"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={1.5}
                                                    stroke="currentColor"
                                                >

                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25Zm.75-12h9v9h-9v-9Z"
                                                    />

                                                </svg>

                                            </span>

                                            <span>
                                                CPU
                                            </span>

                                        </button>


                                        {/* CPU COOLER */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/builder/seleccionar/cpu-cooler"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >

                                                    <path d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z" />

                                                    <path d="M12 12v.01" />

                                                </svg>

                                            </span>

                                            <span>
                                                CPU Cooler
                                            </span>

                                        </button>


                                        {/* MOTHERBOARD */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/builder/seleccionar/motherboard"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >

                                                    <rect
                                                        width="18"
                                                        height="18"
                                                        x="3"
                                                        y="3"
                                                        rx="2"
                                                    />

                                                    <path d="M8 7v7" />
                                                    <path d="M12 7v4" />
                                                    <path d="M16 7v9" />

                                                </svg>

                                            </span>

                                            <span>
                                                Placa Madre
                                            </span>

                                        </button>


                                        {/* RAM */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/builder/seleccionar/memoria"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >

                                                    <path d="M12 12v-2" />
                                                    <path d="M12 18v-2" />
                                                    <path d="M16 12v-2" />
                                                    <path d="M16 18v-2" />
                                                    <path d="M2 11h1.5" />
                                                    <path d="M20 18v-2" />
                                                    <path d="M20.5 11H22" />
                                                    <path d="M4 18v-2" />
                                                    <path d="M8 12v-2" />
                                                    <path d="M8 18v-2" />

                                                    <rect
                                                        x="2"
                                                        y="6"
                                                        width="20"
                                                        height="10"
                                                        rx="2"
                                                    />

                                                </svg>

                                            </span>

                                            <span>
                                                RAM
                                            </span>

                                        </button>


                                        {/* GPU */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/builder/seleccionar/video-card"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >

                                                    <path d="M2 17h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2" />
                                                    <path d="M2 21V3" />
                                                    <path d="M7 17v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3" />

                                                    <circle
                                                        cx="16"
                                                        cy="11"
                                                        r="2"
                                                    />

                                                    <circle
                                                        cx="8"
                                                        cy="11"
                                                        r="2"
                                                    />

                                                </svg>

                                            </span>

                                            <span>
                                                GPU
                                            </span>

                                        </button>


                                        {/* STORAGE */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/builder/seleccionar/storage"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >

                                                    <path d="M10 16h.01" />

                                                    <path d="M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />

                                                    <path d="M21.946 12.013H2.054" />

                                                    <path d="M6 16h.01" />

                                                </svg>

                                            </span>

                                            <span>
                                                Almacenamiento
                                            </span>

                                        </button>


                                        {/* PSU */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/builder/seleccionar/power-supply"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >

                                                    <path d="M14 13h4" />
                                                    <path d="M16 15v-4" />
                                                    <path d="M18 5v2" />
                                                    <path d="M6 13h4" />
                                                    <path d="M6 5v2" />

                                                    <rect
                                                        x="2"
                                                        y="7"
                                                        width="20"
                                                        height="12"
                                                        rx="2"
                                                    />

                                                </svg>

                                            </span>

                                            <span>
                                                Fuente de poder
                                            </span>

                                        </button>


                                        {/* CASE */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/builder/seleccionar/case"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >

                                                    <rect
                                                        width="14"
                                                        height="20"
                                                        x="5"
                                                        y="2"
                                                        rx="2"
                                                    />

                                                    <path d="M15 14h.01" />
                                                    <path d="M9 6h6" />
                                                    <path d="M9 10h6" />

                                                </svg>

                                            </span>

                                            <span>
                                                Case
                                            </span>

                                        </button>

                                    </div>

                                </div>


                                {/* =================================================
                                    COMPONENTES OPCIONALES
                                ================================================= */}

                                <div className="products-dropdown-section optional">

                                    <div className="products-dropdown-heading">

                                        <span className="products-dropdown-label">
                                            COMPONENTES OPCIONALES
                                        </span>

                                        <p>
                                            Complementa tu configuración
                                        </p>

                                    </div>


                                    <div className="products-optional-grid">


                                        {/* MONITOR */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/builder/seleccionar/monitor"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={1.5}
                                                    stroke="currentColor"
                                                    aria-hidden="true"
                                                >

                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25"
                                                    />

                                                </svg>

                                            </span>

                                            Monitor

                                        </button>


                                        {/* TECLADO */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/builder/seleccionar/teclado"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={1.5}
                                                    stroke="currentColor"
                                                    aria-hidden="true"
                                                >

                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M3.75 6.75A2.25 2.25 0 0 1 6 4.5h12a2.25 2.25 0 0 1 2.25 2.25v10.5A2.25 2.25 0 0 1 18 19.5H6a2.25 2.25 0 0 1-2.25-2.25V6.75Z"
                                                    />

                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M7.5 8.25h.01M10.5 8.25h.01M13.5 8.25h.01M16.5 8.25h.01M7.5 11.25h.01M10.5 11.25h.01M13.5 11.25h.01M16.5 11.25h.01M7.5 14.25h9"
                                                    />

                                                </svg>

                                            </span>

                                            Teclado

                                        </button>


                                        {/* MOUSE */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/builder/seleccionar/mouse"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >

                                                    <rect
                                                        x="5"
                                                        y="2"
                                                        width="14"
                                                        height="20"
                                                        rx="7"
                                                    />

                                                    <path d="M12 6v4" />

                                                </svg>

                                            </span>

                                            Mouse

                                        </button>


                                        {/* UPS */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/builder/seleccionar/estabilizador-ups"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={1.5}
                                                    stroke="currentColor"
                                                >

                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M11.412 15.655 9.75 21.75l3.745-4.012M9.257 13.5H3.75l2.659-2.849m2.048-2.194L14.25 2.25 12 10.5h8.25l-4.707 5.043M8.457 8.457 3 3m5.457 5.457 7.086 7.086m0 0L21 21"
                                                    />

                                                </svg>

                                            </span>

                                            UPS

                                        </button>

                                    </div>

                                </div>


                                {/* =================================================
                                    FOOTER
                                ================================================= */}

                                <div className="products-dropdown-footer">

                                    <button
                                        type="button"
                                        onClick={() =>
                                            goTo("/productos")
                                        }
                                    >

                                        <span>
                                            Ver todos los productos
                                        </span>

                                        <strong>
                                            →
                                        </strong>

                                    </button>

                                </div>

                            </div>

                        )}

                    </div>


                    {/* =================================================
                        BUILDER
                    ================================================= */}

                    <button
                        type="button"
                        className={`nav-link ${isBuilder
                            ? "active"
                            : ""
                            }`}
                        onClick={() =>
                            goTo("/builder")
                        }
                    >

                        Builder

                    </button>


                    {/* =================================================
                        MIS CONFIGURACIONES
                    ================================================= */}

                    <button
                        type="button"
                        className={`nav-link ${isSavedBuilds
                            ? "active"
                            : ""
                            }`}
                        onClick={() =>
                            goTo("/configuraciones")
                        }
                    >

                        Mis Configuraciones

                    </button>


                    {/* =================================================
                        ESTADÍSTICAS
                    ================================================= */}

                    <button
                        type="button"
                        className={`nav-link ${isStatistics
                            ? "active"
                            : ""
                            }`}
                        onClick={() =>
                            goTo("/estadisticas")
                        }
                    >

                        Estadisticas

                    </button>

                </nav>


                {/* =================================================
                    ACCIONES
                ================================================= */}

                <div className="header-actions">


                    {/* =================================================
                        BUSCADOR
                    ================================================= */}

                    <form
                        className="header-search"
                        onSubmit={handleSearch}
                    >

                        <span className="search-icon">
                            ⌕
                        </span>

                        <input
                            type="text"
                            value={query}
                            onChange={(event) =>
                                setQuery(
                                    event.target.value
                                )
                            }
                            placeholder="Buscar productos..."
                        />

                    </form>


                    {/* =================================================
                        MODO
                    ================================================= */}

                    <button
                        type="button"
                        className="header-icon-button"
                        aria-label="Cambiar tema"
                    >

                        ☾

                    </button>


                    {/* =================================================
                        USUARIO
                    ================================================= */}

                    <button
                        type="button"
                        className="header-user"
                        aria-label="Perfil"
                    >

                        <span>
                            ♙
                        </span>

                    </button>

                </div>


                {/* =================================================
                    MOBILE
                ================================================= */}

                <button
                    type="button"
                    className={`mobile-menu-button ${menuOpen
                        ? "active"
                        : ""
                        }`}
                    onClick={() =>
                        setMenuOpen(
                            !menuOpen
                        )
                    }
                    aria-label="Abrir menú"
                >

                    <span></span>
                    <span></span>
                    <span></span>

                </button>

            </div>


            {/* =================================================
                MOBILE MENU
            ================================================= */}

            <div
                className={`mobile-menu ${menuOpen
                    ? "open"
                    : ""
                    }`}
            >

                <button
                    type="button"
                    className={
                        (
                            isProducts ||
                            isProductSelector ||
                            isComparison
                        )
                            ? "active"
                            : ""
                    }
                    onClick={() =>
                        goTo("/productos")
                    }
                >

                    Productos

                </button>


                <button
                    type="button"
                    className={
                        isBuilder
                            ? "active"
                            : ""
                    }
                    onClick={() =>
                        goTo("/builder")
                    }
                >

                    Builder

                </button>


                <button
                    type="button"
                    className={
                        isSavedBuilds
                            ? "active"
                            : ""
                    }
                    onClick={() =>
                        goTo("/configuraciones")
                    }
                >

                    Mis Configuraciones

                </button>


                <button
                    type="button"
                    className={
                        isStatistics
                            ? "active"
                            : ""
                    }
                    onClick={() =>
                        goTo("/estadisticas")
                    }
                >

                    Estadisticas

                </button>

            </div>

        </header>

    );

}


export default Header;