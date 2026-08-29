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

        (isBuilder ||
            isProductSelector ||
            isProducts)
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
                >

                    <span className="logo-mark">
                        A
                    </span>

                    <span className="logo-text">

                        <span className="logo-blue">
                            Arma
                        </span>

                        TuPC

                    </span>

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
                                isProductSelector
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
                                                ◈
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
                                                    "/builder/seleccionar/cooler"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">
                                                ◇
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
                                                ▣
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
                                                    "/builder/seleccionar/memory"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">
                                                ▤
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
                                                    "/builder/seleccionar/gpu"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">
                                                ▰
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
                                                ▱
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
                                                    "/builder/seleccionar/psu"
                                                )
                                            }
                                        >

                                            <span className="product-menu-icon">
                                                ⚡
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
                                                ▥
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


                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/productos?category=monitor"
                                                )
                                            }
                                        >

                                            <span>
                                                ◉
                                            </span>

                                            Monitor

                                        </button>


                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/productos?category=keyboard"
                                                )
                                            }
                                        >

                                            <span>
                                                ⌨
                                            </span>

                                            Teclado

                                        </button>


                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/productos?category=mouse"
                                                )
                                            }
                                        >

                                            <span>
                                                ◌
                                            </span>

                                            Mouse

                                        </button>


                                        <button
                                            type="button"
                                            onClick={() =>
                                                goTo(
                                                    "/productos?category=ups"
                                                )
                                            }
                                        >

                                            <span>
                                                ⚡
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
                        TIENDAS
                    ================================================= */}

                    <button
                        type="button"
                        className={`nav-link ${location.pathname.startsWith("/tiendas")
                            ? "active"
                            : ""
                            }`}
                        onClick={() =>
                            goTo("/tiendas")
                        }
                    >

                        Tiendas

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
                        isProducts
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

                    ⚡ Armar mi PC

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
                        location.pathname.startsWith("/tiendas")
                            ? "active"
                            : ""
                    }
                    onClick={() =>
                        goTo("/tiendas")
                    }
                >

                    Tiendas

                </button>

            </div>

        </header>

    );

}

export default Header;