import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getProductComparison } from "../services/productService";

import Header from "../components/Header";
import PriceHistory from "./PriceHistory";

import ProductComparisonHero from "../components/productComparison/ProductComparisonHero";
import ComparisonSection from "../components/productComparison/ComparisonSection";

import "../styles/ProductComparison.css";


function ProductComparison() {

    const { slug } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sortOrder, setSortOrder] = useState("default");


    // =========================================================
    // OBTENER PRODUCTO
    // =========================================================

    useEffect(() => {

        const loadProduct = async () => {

            try {

                setLoading(true);

                const data = await getProductComparison(slug);

                setProduct(data);

            } catch (error) {

                console.error(
                    "Error obteniendo producto:",
                    error
                );

                setError(true);

            } finally {

                setLoading(false);

            }

        };


        loadProduct();

    }, [slug]);


    // =========================================================
    // ORDENAR TIENDAS
    // =========================================================

    const sortedListings = product?.listings
        ? [...product.listings].sort((a, b) => {

            if (sortOrder === "asc") {

                return Number(a.price) - Number(b.price);

            }

            if (sortOrder === "desc") {

                return Number(b.price) - Number(a.price);

            }

            return 0;

        })
        : [];


    // =========================================================
    // LOADING
    // =========================================================

    if (loading) {

        return (

            <div className="page-center">

                <div className="loader"></div>

                <p>
                    Cargando producto...
                </p>

            </div>

        );

    }


    // =========================================================
    // ERROR
    // =========================================================

    if (error || !product) {

        return (

            <div className="page-center">

                <h2>
                    No se pudo cargar el producto
                </h2>

            </div>

        );

    }


    // =========================================================
    // RENDER
    // =========================================================

    return (

        <div className="app">

            {/* =================================================
                HEADER
            ================================================= */}

            <Header />


            {/* =================================================
                MAIN
            ================================================= */}

            <main className="product-comparison-container">


                {/* =================================================
                    BREADCRUMB
                ================================================= */}

                <div className="product-comparison-breadcrumb">

                    <span className="breadcrumb-home">
                        Inicio
                    </span>

                    <span className="breadcrumb-separator">
                        ›
                    </span>

                    <span className="breadcrumb-current">
                        Comparación
                    </span>

                    <span className="breadcrumb-separator">
                        ›
                    </span>

                    <span className="breadcrumb-product">
                        {product.name}
                    </span>

                </div>


                {/* =================================================
                    PRODUCT COMPARISON HERO
                ================================================= */}

                <ProductComparisonHero
                    product={product}
                />


                {/* =================================================
                    PRICE COMPARISON
                ================================================= */}

                <ComparisonSection
                    product={product}
                    listings={sortedListings}
                    sortOrder={sortOrder}
                    setSortOrder={setSortOrder}
                />


                {/* =================================================
                    PRICE HISTORY
                ================================================= */}

                <PriceHistory
                    slug={slug}
                />

            </main>


            {/* =================================================
                FOOTER
            ================================================= */}

            <footer className="footer">

                <p>
                    © 2026 ArmaTuPC —
                    Compara precios de componentes de PC
                </p>

            </footer>

        </div>

    );

}


export default ProductComparison;