import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import "../styles/Header.css";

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

        (isBuilder || isProductSelector || isProducts)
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

                    <button
                        type="button"
                        className={`nav-link ${location.pathname.startsWith("/productos")
                            ? "active"
                            : ""
                            }`}
                        onClick={() => goTo("/productos")}
                    >
                        Productos
                    </button>


                    <button
                        type="button"
                        className={`nav-link ${isBuilder
                            ? "active"
                            : ""
                            }`}
                        onClick={() => goTo("/builder")}
                    >
                        Builder
                    </button>

                    <button
                        type="button"
                        className={`nav-link ${isComparison
                            ? "active"
                            : ""
                            }`}
                        onClick={() => goTo("/configuraciones")}
                    >
                        Mis Configuraciones
                    </button>


                    <button
                        type="button"
                        className={`nav-link ${location.pathname.startsWith("/tiendas")
                            ? "active"
                            : ""
                            }`}
                        onClick={() => goTo("/tiendas")}
                    >
                        Tiendas
                    </button>

                </nav>


                {/* =================================================
                    ACCIONES
                ================================================= */}

                <div className="header-actions">


                    {/* BUSCADOR */}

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
                                setQuery(event.target.value)
                            }
                            placeholder="Buscar productos..."
                        />

                    </form>


                    {/* MODO */}

                    <button
                        type="button"
                        className="header-icon-button"
                        aria-label="Cambiar tema"
                    >
                        ☾
                    </button>


                    {/* USUARIO */}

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
                    className={`mobile-menu-button ${menuOpen ? "active" : ""
                        }`}
                    onClick={() =>
                        setMenuOpen(!menuOpen)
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
                className={`mobile-menu ${menuOpen ? "open" : ""
                    }`}
            >

                <button
                    type="button"
                    className={
                        location.pathname.startsWith("/productos")
                            ? "active"
                            : ""
                    }
                    onClick={() => goTo("/productos")}
                >
                    Productos
                </button>


                <button
                    type="button"
                    className={
                        isComparison
                            ? "active"
                            : ""
                    }
                    onClick={() => goTo("/comparar")}
                >
                    Comparar
                </button>


                <button
                    type="button"
                    className={
                        isBuilder
                            ? "active"
                            : ""
                    }
                    onClick={() => goTo("/builder")}
                >
                    ⚡ Armar mi PC
                </button>


                <button
                    type="button"
                    className={
                        location.pathname.startsWith("/tiendas")
                            ? "active"
                            : ""
                    }
                    onClick={() => goTo("/tiendas")}
                >
                    Tiendas
                </button>

            </div>

        </header>

    );
}


export default Header;