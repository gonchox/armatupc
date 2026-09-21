import { useState, useRef, useEffect } from "react";

function PriceHistoryStoreSelector({
    stores,
    selectedStore,
    onStoreChange
}) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };
    }, []);

    const handleStoreSelect = (store) => {
        onStoreChange(String(store.listingId));
        setIsOpen(false);
    };

    return (
        <div className="store-selector-container">

            {/* ICONO */}
            <div className="store-selector-icon">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M3 9l2-5h14l2 5" />
                    <path d="M5 9v10h14V9" />
                    <path d="M3 9h18" />
                    <path d="M8 13h8" />
                </svg>
            </div>

            {/* SELECTOR */}
            <div
                className="store-selector-content"
                ref={dropdownRef}
            >

                <label className="store-selector-label">
                    Tienda
                </label>

                <button
                    type="button"
                    className={`store-selector ${isOpen ? "is-open" : ""}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span>
                        {selectedStore?.storeName || "Seleccionar tienda"}
                    </span>

                    <svg
                        className={`store-selector-arrow ${isOpen ? "rotate" : ""
                            }`}
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="m6 9 6 6 6-6" />
                    </svg>
                </button>

                {isOpen && (
                    <div className="store-selector-dropdown">

                        {stores.map((store) => (
                            <button
                                type="button"
                                key={store.listingId}
                                className={`store-selector-option ${selectedStore?.listingId ===
                                        store.listingId
                                        ? "selected"
                                        : ""
                                    }`}
                                onClick={() =>
                                    handleStoreSelect(store)
                                }
                            >
                                <span>
                                    {store.storeName}
                                </span>

                                {selectedStore?.listingId ===
                                    store.listingId && (
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="m5 12 4 4L19 6" />
                                        </svg>
                                    )}
                            </button>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
}

export default PriceHistoryStoreSelector;