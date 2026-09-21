import "../../../styles/productComparison/priceHistory/PriceHistoryHeader.css";

function PriceHistoryHeader() {

    return (

        <div
            className="history-header"
        >

            <span
                className="section-label"
            >
                EVOLUCIÓN
            </span>


            <h2>
                Historial de precios
            </h2>


            <p>
                Revisa cómo ha cambiado el precio del producto en el tiempo.
            </p>

        </div>

    );

}


export default PriceHistoryHeader;