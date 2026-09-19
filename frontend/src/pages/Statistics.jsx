import { useEffect, useState } from "react";

import {
    getBestDeals,
    getRecentPriceDrops,
    getLatestProducts,
} from "../services/dashboardService";

import Header from "../components/Header";

import "../styles/statistics/Statistics.css";

import BestDealsSection from "../components/statistics/BestDealsSection";
import PriceDropsSection from "../components/statistics/PriceDropsSection";
import LatestProductsSection from "../components/statistics/LatestProductsSection";


function Statistics() {

    const [bestDeals, setBestDeals] = useState([]);
    const [priceDrops, setPriceDrops] = useState([]);
    const [latestProducts, setLatestProducts] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {

        const loadStatistics = async () => {

            try {

                setLoading(true);
                setError(null);

                const [
                    bestDealsResponse,
                    priceDropsResponse,
                    latestProductsResponse,
                ] = await Promise.all([
                    getBestDeals(),
                    getRecentPriceDrops(),
                    getLatestProducts(),
                ]);


                setBestDeals(
                    bestDealsResponse?.data ??
                    bestDealsResponse ??
                    []
                );


                setPriceDrops(
                    priceDropsResponse?.data ??
                    priceDropsResponse ??
                    []
                );


                setLatestProducts(
                    latestProductsResponse?.data ??
                    latestProductsResponse ??
                    []
                );

            } catch (err) {

                console.error(
                    "Error cargando estadísticas:",
                    err
                );

                setError(
                    "No se pudieron cargar las estadísticas."
                );

            } finally {

                setLoading(false);

            }

        };


        loadStatistics();

    }, []);


    if (loading) {

        return (
            <>
                <Header />

                <main className="estadisticas-page">

                    <div className="estadisticas-loading">

                        <div className="estadisticas-spinner"></div>

                        <p>
                            Cargando estadísticas...
                        </p>

                    </div>

                </main>
            </>
        );

    }


    if (error) {

        return (
            <>
                <Header />

                <main className="estadisticas-page">

                    <div className="estadisticas-error">

                        <h2>
                            No pudimos cargar las estadísticas
                        </h2>

                        <p>
                            {error}
                        </p>

                    </div>

                </main>
            </>
        );

    }


    return (
        <>
            <Header />

            <main className="estadisticas-page">

                {/* =================================================
                HERO
            ================================================= */}

                <section className="estadisticas-hero">

                    <div className="estadisticas-hero-content">

                        <span className="estadisticas-eyebrow">
                            ARMATUPC
                        </span>

                        <h1>
                            Estadís<span>ticas</span>
                        </h1>

                        <p>
                            Descubre las tendencias de precios,
                            mejores ofertas y novedades del catálogo.
                        </p>


                    </div>


                    {/* =============================================
                    INFO CARD
                ============================================= */}

                    <div className="estadisticas-info-card">

                        <div className="estadisticas-info-icon">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            >
                                <path d="M4 19V5" />
                                <path d="M4 19H20" />
                                <path d="M8 17V10" />
                                <path d="M12 17V6" />
                                <path d="M16 17V8" />
                            </svg>
                        </div>

                        <div>
                            <strong>
                                Datos actualizados diariamente
                            </strong>

                            <p>
                                Analizamos miles de precios
                                para ofrecerte la mejor
                                información del mercado.
                            </p>
                        </div>

                    </div>

                </section>


                {/* =================================================
                LATEST PRODUCTS
            ================================================= */}

                <LatestProductsSection
                    products={latestProducts}
                />


                {/* =================================================
                BEST DEALS
            ================================================= */}

                <BestDealsSection
                    deals={bestDeals}
                />


                {/* =================================================
                PRICE DROPS
            ================================================= */}

                <PriceDropsSection
                    priceDrops={priceDrops}
                />

            </main>
        </>
    );

}


export default Statistics;