import React from "react";
import "../../styles/products/ProductsLayout.css";

function ProductsLayout({
    filters,
    children,
}) {
    return (
        <div className="products-layout">
            <aside className="products-layout-filters">
                {filters}
            </aside>

            <section className="products-layout-results">
                {children}
            </section>
        </div>
    );
}

export default ProductsLayout;