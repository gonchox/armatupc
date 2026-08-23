import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Header() {

    const navigate =
        useNavigate();


    const [query, setQuery] =
        useState("");


    // =========================================================
    // BUSCAR PRODUCTO
    // =========================================================

    const handleSearch =
        (event) => {

            event.preventDefault();


            const value =
                query.trim();


            if (!value) {

                return;

            }


            navigate(
                `/productos?query=${encodeURIComponent(value)}`
            );

        };


    return (

        <header className="header">

            <div className="header-content">


                {/* =================================================
                    LOGO
                ================================================= */}

                <div

                    className="logo"

                    onClick={() =>
                        navigate("/")
                    }

                    style={{
                        cursor: "pointer"
                    }}

                >

                    <span>
                        Arma
                    </span>

                    TuPC

                </div>


                {/* =================================================
                    BUSCADOR
                ================================================= */}

                <form

                    className="search"

                    onSubmit={
                        handleSearch
                    }

                >

                    <input

                        type="text"

                        value={
                            query
                        }

                        onChange={
                            (event) =>
                                setQuery(
                                    event.target.value
                                )
                        }

                        placeholder="¿Qué componente estás buscando?"

                    />


                    <button
                        type="submit"
                    >

                        🔍

                    </button>

                </form>


                {/* =================================================
                    NAVEGACIÓN
                ================================================= */}

                <nav>


                    {/* INICIO */}

                    <a

                        href="/"

                        onClick={
                            (event) => {

                                event.preventDefault();

                                navigate("/");

                            }
                        }

                    >

                        Inicio

                    </a>


                    {/* PRODUCTOS */}

                    <a

                        href="/productos"

                        onClick={
                            (event) => {

                                event.preventDefault();

                                navigate(
                                    "/productos"
                                );

                            }
                        }

                    >

                        Productos

                    </a>


                    {/* BUILDER */}

                    <a

                        href="/builder"

                        onClick={
                            (event) => {

                                event.preventDefault();

                                navigate(
                                    "/builder"
                                );

                            }
                        }

                    >

                        Builder

                    </a>


                    {/* MIS CONFIGURACIONES */}

                    <a

                        href="/configuraciones"

                        onClick={
                            (event) => {

                                event.preventDefault();

                                navigate(
                                    "/configuraciones"
                                );

                            }
                        }

                    >

                        Mis configuraciones

                    </a>


                </nav>

            </div>

        </header>

    );

}


export default Header;