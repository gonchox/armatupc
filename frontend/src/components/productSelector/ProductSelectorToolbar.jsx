// =========================================================
// PRODUCT SELECTOR TOOLBAR
// =========================================================

function ProductSelectorToolbar({
    loading,
    productsCount,
    componentName,
    search,
    onSearchChange,
    onSearch
}) {

    return (

        <section
            className="selector-toolbar"
        >

            <div
                className="products-count"
            >

                {
                    loading

                        ? "Buscando productos..."

                        : `${productsCount} productos encontrados`
                }

            </div>


            <form

                className="selector-search"

                onSubmit={
                    onSearch
                }

            >

                <input

                    type="text"

                    placeholder={
                        `Buscar ${componentName.toLowerCase()}...`
                    }

                    value={
                        search
                    }

                    onChange={
                        onSearchChange
                    }

                />


                <button
                    type="submit"
                >

                    🔍

                </button>

            </form>

        </section>

    );

}


export default ProductSelectorToolbar;