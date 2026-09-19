import { useEffect, useState } from "react";

import {
    ChartBarIcon,
    TagIcon,
    ArrowTrendingDownIcon,
    CubeIcon,
    ArrowTrendingUpIcon,
} from "@heroicons/react/24/outline";

import {
    getBestDeals,
    getRecentPriceDrops,
    getLatestProducts,
    getProducts,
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

    const [totalProducts, setTotalProducts] = useState(null);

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
                    productsResponse,
                ] = await Promise.all([
                    getBestDeals(),
                    getRecentPriceDrops(),
                    getLatestProducts(),

                    // Solo necesitamos totalElements
                    getProducts({
                        page: 0,
                        size: 1,
                    }),
                ]);


                /* =====================================================
                   BEST DEALS
                ===================================================== */

                setBestDeals(
                    bestDealsResponse?.data ??
                    bestDealsResponse ??
                    []
                );


                /* =====================================================
                   PRICE DROPS
                ===================================================== */

                setPriceDrops(
                    priceDropsResponse?.data ??
                    priceDropsResponse ??
                    []
                );


                /* =====================================================
                   LATEST PRODUCTS
                ===================================================== */

                setLatestProducts(
                    latestProductsResponse?.data ??
                    latestProductsResponse ??
                    []
                );


                /* =====================================================
                   TOTAL PRODUCTS
                ===================================================== */

                setTotalProducts(
                    productsResponse?.totalElements ?? null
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


    /* =========================================================
       LOADING
    ========================================================= */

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


    /* =========================================================
       ERROR
    ========================================================= */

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

                    {/* =================================================
                        HERO LEFT
                    ================================================= */}

                    <div className="estadisticas-hero-content">

                        <div className="estadisticas-title-row">

                            <h1>
                                Estadís<span>ticas</span>
                            </h1>


                            <div className="estadisticas-live-badge">

                                <ArrowTrendingUpIcon />

                                <span>
                                    Datos en tiempo real
                                </span>

                                <i></i>

                            </div>

                        </div>


                        <p>
                            Descubre las tendencias de precios,
                            mejores ofertas y novedades del catálogo.
                        </p>


                        {/* =================================================
                            METRICS
                        ================================================= */}

                        <div className="estadisticas-metrics">

                            {/* =================================================
                                BEST DEALS
                            ================================================= */}

                            <div className="estadisticas-metric-card">

                                <div className="estadisticas-metric-icon blue">
                                    <ChartBarIcon />
                                </div>

                                <div className="estadisticas-metric-info">

                                    <span>
                                        Mejores ofertas
                                    </span>

                                    <strong>
                                        {bestDeals.length}
                                    </strong>

                                </div>

                                <div className="estadisticas-metric-change positive">

                                    <ArrowTrendingUpIcon />

                                    <span>
                                        disponibles
                                    </span>

                                </div>

                            </div>


                            {/* =================================================
                                PRICE DROPS
                            ================================================= */}

                            <div className="estadisticas-metric-card">

                                <div className="estadisticas-metric-icon purple">
                                    <TagIcon />
                                </div>

                                <div className="estadisticas-metric-info">

                                    <span>
                                        Bajadas de precio
                                    </span>

                                    <strong>
                                        {priceDrops.length}
                                    </strong>

                                </div>

                                <div className="estadisticas-metric-change positive">

                                    <ArrowTrendingDownIcon />

                                    <span>
                                        detectadas
                                    </span>

                                </div>

                            </div>


                            {/* =================================================
                                LATEST PRODUCTS
                            ================================================= */}

                            <div className="estadisticas-metric-card">

                                <div className="estadisticas-metric-icon green">
                                    <ArrowTrendingUpIcon />
                                </div>

                                <div className="estadisticas-metric-info">

                                    <span>
                                        Nuevos productos
                                    </span>

                                    <strong>
                                        {latestProducts.length}
                                    </strong>

                                </div>

                                <div className="estadisticas-metric-change positive">

                                    <ArrowTrendingUpIcon />

                                    <span>
                                        recientes
                                    </span>

                                </div>

                            </div>


                            {/* =================================================
                                TOTAL CATALOG
                            ================================================= */}

                            <div className="estadisticas-metric-card">

                                <div className="estadisticas-metric-icon orange">
                                    <CubeIcon />
                                </div>

                                <div className="estadisticas-metric-info">

                                    <span>
                                        Productos en catálogo
                                    </span>

                                    <strong>
                                        {totalProducts !== null
                                            ? totalProducts
                                            : "—"
                                        }
                                    </strong>

                                </div>

                                <div className="estadisticas-metric-change neutral">

                                    <span>
                                        activos
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =================================================
                        HERO RIGHT
                    ================================================= */}

                    <div className="estadisticas-hero-right">

                        {/* =================================================
                            INFO CARD
                        ================================================= */}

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


                        {/* =================================================
                            DECORATIVE GRAPH
                        ================================================= */}

                        <div className="estadisticas-decoration">

                            <div className="estadisticas-decoration-label">

                                <span>
                                    Mejores decisiones
                                </span>

                                <span>
                                    en tecnología
                                </span>

                            </div>


                            <div className="estadisticas-decoration-arrow">
                                ↗
                            </div>


                            <div className="estadisticas-chart">

                                <span className="chart-line"></span>

                                <span className="chart-point"></span>

                                <span className="chart-bar bar-1"></span>
                                <span className="chart-bar bar-2"></span>
                                <span className="chart-bar bar-3"></span>

                            </div>


                            <div className="estadisticas-decoration-text">

                                <span>
                                    HARDWARE
                                </span>

                                <span>
                                    MEJORES PRECIOS
                                </span>

                                <span>
                                    MÁS POSIBILIDADES
                                </span>

                                <b></b>

                            </div>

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