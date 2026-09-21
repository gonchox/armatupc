import ProductComparisonFeatures from "./ProductComparisonFeatures";
import ProductBestPrice from "./ProductBestPrice";

import "../../styles/productComparison/ComparisonHero.css";


function ProductComparisonHero({ product }) {

    return (

        <section className="comparison-hero">


            {/* =================================================
                PRODUCT IMAGE
            ================================================= */}

            <div className="comparison-product-image">

                {product.imageUrl ? (

                    <img
                        src={product.imageUrl}
                        alt={product.name}
                    />

                ) : (

                    <div className="image-placeholder">
                        Sin imagen
                    </div>

                )}

            </div>


            {/* =================================================
                PRODUCT INFORMATION
            ================================================= */}

            <div className="comparison-product-info">


                <span className="comparison-label">

                    COMPARACIÓN DE PRECIOS

                </span>


                <h1>

                    {product.name}

                </h1>


                {product.brandName && (

                    <span className="comparison-brand">

                        {product.brandName}

                    </span>

                )}


                <p className="comparison-description">

                    Compara precios y disponibilidad entre las
                    principales tiendas de tecnología.

                </p>


                {/* =================================================
                    FEATURES
                ================================================= */}

                <ProductComparisonFeatures
                    product={product}
                />


                {/* =================================================
                    BEST PRICE
                ================================================= */}

                <ProductBestPrice
                    product={product}
                />

            </div>

        </section>

    );

}


export default ProductComparisonHero;