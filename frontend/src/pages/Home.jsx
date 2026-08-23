import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Header from "../components/Header";
import { getFeaturedProducts } from "../services/productService";

import "../styles/Home.css";

function Home() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const loadProducts = async () => {

            try {

                const data = await getFeaturedProducts();

                setProducts(data || []);

            } catch (error) {

                console.error(
                    "Error obteniendo productos destacados:",
                    error
                );

            } finally {

                setLoading(false);

            }

        };

        loadProducts();

    }, []);

    return (
        <div className="home">

            <Header />

            {/* HERO */}

            <section className="hero">

                <div className="hero-content">

                    <span className="hero-label">
                        COMPARA. AHORRA. DECIDE.
                    </span>

                    <h1>
                        Encuentra el mejor precio
                        <span> para tu PC</span>
                    </h1>

                    <p>
                        Comparamos precios y disponibilidad
                        de las principales tiendas de tecnología
                        para que encuentres la mejor oferta.
                    </p>

                    {/* AHORA VA AL CATÁLOGO GENERAL */}

                    <Link
                        to="/productos"
                        className="hero-button"
                    >
                        Explorar productos →
                    </Link>

                </div>

            </section>


            {/* CATEGORÍAS */}

            <section className="categories">

                <div className="section-heading">

                    <span>
                        EXPLORA
                    </span>

                    <h2>
                        ¿Qué estás buscando?
                    </h2>

                </div>


                <div className="category-grid">

                    <div className="category-card">

                        <div className="category-icon">
                            🖥️
                        </div>

                        <h3>
                            Monitores
                        </h3>

                        <p>
                            Encuentra monitores al mejor precio.
                        </p>

                    </div>


                    <div className="category-card">

                        <div className="category-icon">
                            🎮
                        </div>

                        <h3>
                            Tarjetas gráficas
                        </h3>

                        <p>
                            Compara GPUs de diferentes tiendas.
                        </p>

                    </div>


                    <div className="category-card">

                        <div className="category-icon">
                            ⚡
                        </div>

                        <h3>
                            Fuentes de poder
                        </h3>

                        <p>
                            Encuentra la fuente ideal para tu PC.
                        </p>

                    </div>


                    <div className="category-card">

                        <div className="category-icon">
                            💾
                        </div>

                        <h3>
                            Almacenamiento
                        </h3>

                        <p>
                            SSD, NVMe y almacenamiento.
                        </p>

                    </div>

                </div>

            </section>


            {/* PRODUCTOS DESTACADOS */}

            <section className="featured">

                <div className="section-heading">

                    <span>
                        PRODUCTOS
                    </span>

                    <h2>
                        Productos destacados
                    </h2>

                    <p>
                        Algunos productos disponibles en
                        nuestra plataforma.
                    </p>

                </div>


                {loading ? (

                    <div className="loading">
                        Cargando productos...
                    </div>

                ) : (

                    <div className="product-grid">

                        {products.map((product) => (

                            <article
                                className="home-product-card"
                                key={product.id}
                            >

                                <div className="product-image">

                                    <img
                                        src={product.imageUrl}
                                        alt={product.name}
                                    />

                                </div>


                                <div className="product-info">

                                    <span className="product-brand">
                                        {product.brandName}
                                    </span>

                                    <h3>
                                        {product.name}
                                    </h3>

                                    <p>
                                        SKU: {product.sku}
                                    </p>


                                    {/* RUTA CORREGIDA */}

                                    <Link
                                        to={`/comparacion/${product.slug}`}
                                        className="compare-button"
                                    >
                                        Comparar precios →
                                    </Link>

                                </div>

                            </article>

                        ))}

                    </div>

                )}

            </section>


            {/* CTA */}

            <section className="cta">

                <div>

                    <span>
                        ARMA TU PC
                    </span>

                    <h2>
                        No pagues de más por tus componentes.
                    </h2>

                    <p>
                        Compara precios antes de comprar.
                    </p>

                </div>


                <Link
                    to="/productos"
                    className="cta-button"
                >
                    Ver productos →
                </Link>

            </section>


            {/* FOOTER */}

            <footer className="footer">

                <strong>
                    ArmaTuPC
                </strong>

                <span>
                    Compara precios. Compra mejor.
                </span>

            </footer>

        </div>
    );
}

export default Home;