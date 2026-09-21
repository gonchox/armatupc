function PriceHistoryPeriod({
    period,
    onPeriodChange
}) {

    const periods = [

        {
            value: "24h",
            label: "24 horas"
        },

        {
            value: "7d",
            label: "7 días"
        },

        {
            value: "30d",
            label: "30 días"
        },

        {
            value: "all",
            label: "Todo"
        }

    ];


    return (

        <div
            className="history-toolbar"
        >

            <div
                className="period-heading"
            >

                <div
                    className="period-icon"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-up-down preview-icon"><path d="M14.828 14.828 21 21" /><path d="M21 16v5h-5" /><path d="m21 3-9 9-4-4-6 6" /><path d="M21 8V3h-5" /></svg>
                </div>


                <div>

                    <strong>
                        Evolución del precio
                    </strong>

                    <span>
                        Visualiza la variación del precio a lo largo del tiempo.
                    </span>

                </div>

            </div>


            <div
                className="period-controls"
            >

                <span
                    className="period-title"
                >
                    Período
                </span>


                <div
                    className="period-buttons"
                >

                    {periods.map(
                        item => (

                            <button

                                key={
                                    item.value
                                }

                                type="button"

                                className={
                                    period ===
                                        item.value
                                        ? "active"
                                        : ""
                                }

                                onClick={() =>
                                    onPeriodChange(
                                        item.value
                                    )
                                }

                            >

                                {
                                    item.label
                                }

                            </button>

                        )
                    )}

                </div>

            </div>

        </div>

    );

}


export default PriceHistoryPeriod;