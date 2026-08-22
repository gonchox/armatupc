// =========================================================
// PRODUCT SELECTOR HEADER
// =========================================================

function ProductSelectorHeader({
    componentName
}) {

    return (

        <div
            className="selector-header"
        >

            <span
                className="selector-label"
            >

                ARMA TU PC

            </span>


            <h1>

                Elige un{" "}

                {
                    componentName
                }

            </h1>


            <p>

                Selecciona el{" "}

                {
                    componentName
                        .toLowerCase()
                }

                {" "}que quieres agregar
                a tu configuración.

            </p>

        </div>

    );

}


export default ProductSelectorHeader;