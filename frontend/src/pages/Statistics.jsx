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

                <div className="estadisticas-container">


                    {/* =================================================
                        HEADER DE LA PÁGINA
                    ================================================= */}

                    <section className="estadisticas-header">

                        <span className="estadisticas-eyebrow">
                            ARMATUPC
                        </span>

                        <h1>
                            Estadísticas
                        </h1>

                        <p>
                            Descubre las tendencias de precios,
                            mejores ofertas y novedades del catálogo.
                        </p>

                    </section>
                    {/* =================================================
                        PRODUCTOS RECIENTES
                    ================================================= */}

                    <LatestProductsSection
                        products={latestProducts}
                    />

                    {/* =================================================
                        MEJORES OFERTAS
                    ================================================= */}

                    <BestDealsSection
                        deals={bestDeals}
                    />


                    {/* =================================================
                        BAJADAS DE PRECIO
                    ================================================= */}

                    <PriceDropsSection
                        priceDrops={priceDrops}
                    />




                </div>

            </main>

        </>

    );

}


export default Statistics;