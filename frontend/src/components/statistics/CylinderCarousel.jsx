import React from "react";

import "../../styles/statistics/CylinderCarousel.css";

const CylinderCarousel = React.forwardRef(
    (
        {
            items = [],
            className = "",
            containerClassName = "",
            animationDuration = 36,
            cardWidth = 280,
            renderItem,
            ...props
        },
        ref
    ) => {
        const N = items.length;

        if (N === 0) {
            return null;
        }

        const customStyle = {
            "--n": N,
            "--w": `${cardWidth}px`,
            "--ba": `calc(1turn / var(--n))`,
            "--anim-dur": `${animationDuration}s`,
        };

        return (
            <div
                ref={ref}
                className={`cylinder-carousel ${className}`}
                style={{
                    perspective: "35em",
                    maskImage:
                        "linear-gradient(90deg, transparent, #000 20% 80%, transparent)",
                    WebkitMaskImage:
                        "linear-gradient(90deg, transparent, #000 20% 80%, transparent)",
                }}
                {...props}
            >
                <div
                    className={`cylinder-carousel-container ${containerClassName}`}
                    style={{
                        ...customStyle,
                        animation:
                            "ry var(--anim-dur) linear infinite",
                    }}
                >
                    <style>
                        {`
                            @keyframes ry {
                                to {
                                    transform: rotateY(1turn);
                                }
                            }
                        `}
                    </style>

                    {items.map((item, i) => (
                        <div
                            key={item.id ?? i}
                            className="cylinder-carousel-item"
                            style={{
                                width: "var(--w)",
                                "--i": i,

                                /*
                                 * Fórmula original de VengeanceUI.
                                 * No modificar.
                                 */
                                transform:
                                    "rotateY(calc(var(--i) * var(--ba))) translateZ(calc(-1 * (0.5 * var(--w) + 0.5em) / tan(0.5 * var(--ba))))",
                            }}
                        >
                            {renderItem
                                ? renderItem(item, i)
                                : null}
                        </div>
                    ))}
                </div>
            </div>
        );
    }
);

CylinderCarousel.displayName =
    "CylinderCarousel";

export default CylinderCarousel;