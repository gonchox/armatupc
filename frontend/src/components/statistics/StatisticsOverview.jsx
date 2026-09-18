import {
    CubeIcon,
    ShoppingBagIcon,
    TagIcon,
    Squares2X2Icon,
    ChartBarIcon,
} from "@heroicons/react/24/outline";

import "../../styles/statistics/StatisticsOverview.css";


function StatisticsOverview({ statistics }) {

    if (!statistics) {
        return null;
    }


    const stats = [
        {
            label: "Productos",
            value: statistics.products,
            icon: CubeIcon,
        },
        {
            label: "Listings",
            value: statistics.listings,
            icon: ShoppingBagIcon,
        },
        {
            label: "Marcas",
            value: statistics.brands,
            icon: TagIcon,
        },
        {
            label: "Categorías",
            value: statistics.categories,
            icon: Squares2X2Icon,
        },
        {
            label: "Historial de precios",
            value: statistics.priceHistory,
            icon: ChartBarIcon,
        },
    ];


    return (

        <section className="statistics-overview">

            <div className="statistics-overview-grid">

                {stats.map((stat) => {

                    const Icon = stat.icon;

                    return (

                        <article
                            className="statistics-card"
                            key={stat.label}
                        >

                            <div className="statistics-card-icon">

                                <Icon />

                            </div>


                            <div className="statistics-card-content">

                                <span className="statistics-card-label">
                                    {stat.label}
                                </span>

                                <strong className="statistics-card-value">
                                    {Number(
                                        stat.value ?? 0
                                    ).toLocaleString("es-PE")}
                                </strong>

                            </div>

                        </article>

                    );

                })}

            </div>

        </section>

    );

}


export default StatisticsOverview;