
import "../../../styles/productComparison/priceHistory/PriceHistoryBenefits.css";
function PriceHistoryBenefits() {

    const benefits = [

        {
            icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hourglass preview-icon"><path d="M5 22h14" /><path d="M5 2h14" /><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" /><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" /></svg>),
            title: "Datos en tiempo real",
            description: "Precios actualizados automáticamente"
        },

        {
            icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-package preview-icon"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /><path d="M12 22V12" /><polyline points="3.29 7 12 12 20.71 7" /><path d="m7.5 4.27 9 5.15" /></svg>),
            title: "Fuentes confiables",
            description: "Solo tiendas verificadas"
        },

        {
            icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hand-coins preview-icon"><path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" /><path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" /><path d="m2 16 6 6" /><circle cx="16" cy="9" r="2.9" /><circle cx="6" cy="5" r="3" /></svg>),
            title: "Mejores decisiones",
            description: "Compara al mejor precio"
        },

        {
            icon: "♧",
            title: "Configura una alerta",
            description: "Te avisamos cuando baje de precio"
        }

    ];


    return (

        <div
            className="history-benefits"
        >

            {benefits.map(
                benefit => (

                    <div
                        className="history-benefit"
                        key={benefit.title}
                    >

                        <div
                            className="history-benefit-icon"
                        >
                            {benefit.icon}
                        </div>


                        <div>

                            <strong>
                                {benefit.title}
                            </strong>

                            <span>
                                {benefit.description}
                            </span>

                        </div>

                    </div>

                )
            )}

        </div>

    );

}


export default PriceHistoryBenefits;