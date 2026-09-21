import ComparisonHeader from "./ComparisonHeader";
import StoreList from "./StoreList";

import "../../styles/productComparison/ComparisonSection.css";


function ComparisonSection({
    product,
    listings,
    sortOrder,
    setSortOrder
}) {

    return (

        <section className="comparison-section">


            {/* =================================================
                HEADER
            ================================================= */}

            <ComparisonHeader
                product={product}
                sortOrder={sortOrder}
                setSortOrder={setSortOrder}
            />


            {/* =================================================
                STORES
            ================================================= */}

            <StoreList
                product={product}
                listings={listings}
            />

        </section>

    );

}


export default ComparisonSection;