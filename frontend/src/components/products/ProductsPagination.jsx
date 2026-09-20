import React from "react";
import "../../styles/products/ProductsPagination.css";

function ProductsPagination({
    currentPage,
    totalPages,
    onPageChange,
}) {
    if (!totalPages || totalPages <= 1) {
        return null;
    }

    const handlePrevious = () => {
        if (currentPage > 0) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages - 1) {
            onPageChange(currentPage + 1);
        }
    };

    return (
        <nav
            className="products-pagination"
            aria-label="Paginación de productos"
        >
            <button
                type="button"
                className="pagination-button pagination-prev"
                onClick={handlePrevious}
                disabled={currentPage === 0}
                aria-label="Página anterior"
            >
                <span aria-hidden="true">←</span>
                <span>Anterior</span>
            </button>

            <div className="pagination-pages">
                {Array.from(
                    { length: totalPages },
                    (_, index) => index
                ).map((page) => (
                    <button
                        key={page}
                        type="button"
                        className={`pagination-page ${page === currentPage
                            ? "pagination-page-active"
                            : ""
                            }`}
                        onClick={() => onPageChange(page)}
                        aria-current={
                            page === currentPage
                                ? "page"
                                : undefined
                        }
                    >
                        {page + 1}
                    </button>
                ))}
            </div>

            <button
                type="button"
                className="pagination-button pagination-next"
                onClick={handleNext}
                disabled={currentPage === totalPages - 1}
                aria-label="Página siguiente"
            >
                <span>Siguiente</span>
                <span aria-hidden="true">→</span>
            </button>
        </nav>
    );
}

export default ProductsPagination;