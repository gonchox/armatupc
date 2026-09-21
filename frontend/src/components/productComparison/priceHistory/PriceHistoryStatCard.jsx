function PriceHistoryStatCard({
    type,
    label,
    value,
    secondary,
    variation
}) {

    return (

        <div
            className={`stat-card stat-card-${type}`}
        >

            <div
                className="stat-card-icon"
            >

                {type === "current" && (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-tags preview-icon"
                    >
                        <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
                        <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
                        <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
                    </svg>
                )}

                {type === "minimum" && (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-square-minus preview-icon"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M8 12h8" /></svg>)}

                {type === "maximum" && (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-square-plus preview-icon"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M8 12h8" /><path d="M12 8v8" /></svg>)}

                {type === "average" && (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-minimize-2 preview-icon"><path d="m14 10 7-7" /><path d="M20 10h-6V4" /><path d="m3 21 7-7" /><path d="M4 14h6v6" /></svg>)}

                {type === "variation" && (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-percent preview-icon"><line x1="19" x2="5" y1="5" y2="19" /><circle cx="6.5" cy="6.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></svg>)}

            </div>


            <div
                className="stat-card-content"
            >

                <span>
                    {label}
                </span>


                <strong
                    className={
                        type === "variation"
                            ? variation
                            : ""
                    }
                >
                    {value}
                </strong>


                {secondary && (

                    <small>
                        {secondary}
                    </small>

                )}

            </div>

        </div>

    );

}


export default PriceHistoryStatCard;