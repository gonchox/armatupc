import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Header() {
    const navigate = useNavigate();
    const [query, setQuery] = useState("");

    const handleSearch = (event) => {
        event.preventDefault();

        const value = query.trim();

        if (!value) {
            return;
        }

        navigate(`/productos?query=${encodeURIComponent(value)}`);
    };

    return (
        <header className="header">

            <div className="header-content">

                {/* LOGO */}

                <div
                    className="logo"
                    onClick={() => navigate("/")}
                    style={{ cursor: "pointer" }}
                >
                    <span>Arma</span>TuPC
                </div>


                {/* BUSCADOR */}

                <form
                    className="search"
                    onSubmit={handleSearch}
                >

                    <input
                        type="text"
                        value={query}
                        onChange={(event) =>
                            setQuery(event.target.value)
                        }
                        placeholder="¿Qué componente estás buscando?"
                    />

                    <button type="submit">
                        🔍
                    </button>

                </form>


                {/* NAVEGACIÓN */}

                <nav>

                    <a
                        href="/"
                        onClick={(e) => {
                            e.preventDefault();
                            navigate("/");
                        }}
                    >
                        Inicio
                    </a>

                    <a
                        href="/productos"
                        onClick={(e) => {
                            e.preventDefault();
                            navigate("/productos");
                        }}
                    >
                        Productos
                    </a>

                    <a
                        href="#"
                        onClick={(e) => e.preventDefault()}
                    >
                        Tiendas
                    </a>

                </nav>

            </div>

        </header>
    );
}

export default Header;