import {
    useEffect,
    useState
} from "react";


import {
    useNavigate
} from "react-router-dom";


import {
    motion
} from "framer-motion";


import Header
    from "../components/Header";


import Footer
    from "../components/Footer";


import LoadBuildModal
    from "../components/builds/LoadBuildModal";


import DeleteBuildModal
    from "../components/builds/DeleteBuildModal";


import SavedBuildsHeader
    from "../components/savedBuilds/SavedBuildsHeader";


import SavedBuildsStats
    from "../components/savedBuilds/SavedBuildsStats";


import SavedBuildsToolbar
    from "../components/savedBuilds/SavedBuildsToolbar";


import SavedBuildCard
    from "../components/savedBuilds/SavedBuildCard";


import SavedBuildsEmpty
    from "../components/savedBuilds/SavedBuildsEmpty";


import SavedBuildsCreate
    from "../components/savedBuilds/SavedBuildsCreate";

import SavedBuildDetailsModal from "../components/savedBuilds/SavedBuildDetailsModal";

import "../styles/savedBuilds/SavedBuildDetailsModal.css";


import {
    getSavedBuilds,
    deleteSavedBuild,
    getSavedBuild,
    saveBuild
} from "../utils/builder/buildStorage";


import {
    calculateBuildSummary
} from "../utils/builder/buildCalculations";


import {
    mainComponents,
    optionalComponents
} from "../config/builderComponents";


import "../styles/SavedBuilds.css";


import "../styles/builds/LoadBuildModal.css";


import "../styles/builds/DeleteBuildModal.css";


// =========================================================
// SAVED BUILDS
// =========================================================

function SavedBuilds() {

    // =====================================================
    // ANIMACIONES
    // =====================================================

    const pageTransition = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    };

    // =====================================================
    // ANIMACIÓN — ESTADÍSTICAS
    // IMPORTANTE:
    // No usar transform (y / scale) porque SavedBuildsStats
    // utiliza posicionamiento propio dentro del header.
    // =====================================================

    const statsTransition = {

        hidden: {
            opacity: 0
        },

        visible: {

            opacity: 1,

            transition: {
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1]
            }

        }

    };

    const listTransition = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    };

    const cardTransition = {
        hidden: {
            opacity: 0,
            y: 22,
            scale: 0.985
        },
        visible: (index) => ({
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.55,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1]
            }
        })
    };


    const navigate =
        useNavigate();


    // =====================================================
    // CONFIGURACIONES
    // =====================================================

    const [
        savedBuilds,
        setSavedBuilds
    ] = useState([]);


    // =====================================================
    // BÚSQUEDA
    // =====================================================

    const [
        searchTerm,
        setSearchTerm
    ] = useState("");


    // =====================================================
    // ORDENAMIENTO
    // =====================================================

    const [
        sortBy,
        setSortBy
    ] = useState("recent");


    // =====================================================
    // MODO DE VISTA
    // =====================================================

    const [
        viewMode,
        setViewMode
    ] = useState("list");


    // =====================================================
    // MODAL CARGAR
    // =====================================================

    const [
        showLoadModal,
        setShowLoadModal
    ] = useState(false);


    const [
        pendingBuild,
        setPendingBuild
    ] = useState(null);


    // =====================================================
    // MODAL ELIMINAR
    // =====================================================

    const [
        showDeleteModal,
        setShowDeleteModal
    ] = useState(false);


    const [
        pendingDelete,
        setPendingDelete
    ] = useState(null);


    // =====================================================
    // MODAL — VER COMPONENTES
    // =====================================================

    const [
        selectedBuildForDetails,
        setSelectedBuildForDetails
    ] = useState(null);


    // =====================================================
    // CARGAR CONFIGURACIONES
    // =====================================================

    useEffect(() => {

        setSavedBuilds(
            getSavedBuilds()
        );

    }, []);


    // =====================================================
    // ESTADÍSTICAS
    // =====================================================

    const configuredComponents =
        savedBuilds.reduce(
            (total, saved) => {

                if (!saved?.build) {
                    return total;
                }


                const components =
                    Object.values(
                        saved.build
                    ).filter(
                        (component) =>
                            component !== null &&
                            component !== undefined
                    );


                return (
                    total +
                    components.length
                );

            },
            0
        );


    // =====================================================
    // CONFIGURACIÓN MÁS RECIENTE
    // =====================================================

    const latestBuild =
        savedBuilds.length > 0
            ? [...savedBuilds].sort(
                (a, b) => {

                    const dateA =
                        new Date(
                            a.updatedAt ||
                            a.createdAt ||
                            0
                        ).getTime();


                    const dateB =
                        new Date(
                            b.updatedAt ||
                            b.createdAt ||
                            0
                        ).getTime();


                    return dateB - dateA;

                }
            )[0]
            : null;


    // =====================================================
    // FECHA DE ÚLTIMA CONFIGURACIÓN
    // =====================================================

    const lastConfiguration =
        latestBuild
            ? new Intl.DateTimeFormat(
                "es-PE",
                {
                    day: "numeric",
                    month: "short"
                }
            ).format(
                new Date(
                    latestBuild.updatedAt ||
                    latestBuild.createdAt
                )
            )
            : "—";


    // =====================================================
    // CONFIGURACIONES FILTRADAS
    // =====================================================

    const normalizedSearch =
        searchTerm
            .trim()
            .toLowerCase();


    const filteredBuilds =
        savedBuilds.filter(
            (saved) => {

                // =============================================
                // SIN BÚSQUEDA
                // =============================================

                if (!normalizedSearch) {
                    return true;
                }


                // =============================================
                // NOMBRE
                // =============================================

                const name =
                    String(
                        saved?.name || ""
                    ).toLowerCase();


                // =============================================
                // ID
                // =============================================

                const id =
                    String(
                        saved?.id || ""
                    ).toLowerCase();


                // =============================================
                // RESULTADO
                // =============================================

                return (
                    name.includes(
                        normalizedSearch
                    ) ||
                    id.includes(
                        normalizedSearch
                    )
                );

            }
        );


    // =====================================================
    // CONFIGURACIONES ORDENADAS
    // =====================================================

    const sortedBuilds =
        [...filteredBuilds].sort(
            (a, b) => {

                // =============================================
                // MÁS RECIENTE
                // =============================================

                if (sortBy === "recent") {

                    const dateA =
                        new Date(
                            a.updatedAt ||
                            a.createdAt ||
                            0
                        ).getTime();


                    const dateB =
                        new Date(
                            b.updatedAt ||
                            b.createdAt ||
                            0
                        ).getTime();


                    return dateB - dateA;

                }


                // =============================================
                // PRECIO CONFIGURACIÓN A
                // =============================================

                const priceA =
                    Number(
                        calculateBuildSummary(
                            a.build || {},
                            mainComponents,
                            optionalComponents
                        ).total
                    ) || 0;


                // =============================================
                // PRECIO CONFIGURACIÓN B
                // =============================================

                const priceB =
                    Number(
                        calculateBuildSummary(
                            b.build || {},
                            mainComponents,
                            optionalComponents
                        ).total
                    ) || 0;


                // =============================================
                // PRECIO MÁS BAJO
                // =============================================

                if (sortBy === "priceLow") {

                    return priceA - priceB;

                }


                // =============================================
                // PRECIO MÁS ALTO
                // =============================================

                if (sortBy === "priceHigh") {

                    return priceB - priceA;

                }


                return 0;

            }
        );


    // =====================================================
    // ESTADO DE BÚSQUEDA
    // =====================================================

    const isSearching =
        normalizedSearch.length > 0;


    const hasSearchResults =
        sortedBuilds.length > 0;


    // =====================================================
    // ELIMINAR CONFIGURACIÓN
    // =====================================================

    const handleDelete =
        (saved) => {

            if (!saved) {
                return;
            }


            setPendingDelete(
                saved
            );


            setShowDeleteModal(
                true
            );

        };


    // =====================================================
    // CANCELAR ELIMINACIÓN
    // =====================================================

    const handleCancelDelete =
        () => {

            setShowDeleteModal(
                false
            );


            setPendingDelete(
                null
            );

        };


    // =====================================================
    // CONFIRMAR ELIMINACIÓN
    // =====================================================

    const handleConfirmDelete =
        () => {

            if (!pendingDelete) {
                return;
            }


            deleteSavedBuild(
                pendingDelete.id
            );


            setSavedBuilds(
                getSavedBuilds()
            );


            setShowDeleteModal(
                false
            );


            setPendingDelete(
                null
            );

        };


    // =====================================================
    // CARGAR CONFIGURACIÓN
    // =====================================================

    const handleLoad =
        (saved) => {

            if (
                !saved ||
                !saved.build
            ) {

                return;

            }


            // =============================================
            // BUILD ACTUAL
            // =============================================

            const currentBuild =
                getSavedBuild();


            const hasCurrentBuild =
                Object.values(
                    currentBuild || {}
                ).some(
                    (value) =>
                        value !== null &&
                        value !== undefined &&
                        (
                            !Array.isArray(value) ||
                            value.length > 0
                        )
                );


            // =============================================
            // SI YA EXISTE UNA CONFIGURACIÓN
            // =============================================

            if (hasCurrentBuild) {

                setPendingBuild(
                    saved
                );


                setShowLoadModal(
                    true
                );


                return;

            }


            // =============================================
            // SI NO EXISTE BUILD
            // CARGAR DIRECTAMENTE
            // =============================================

            saveBuild(
                saved.build
            );


            navigate(
                "/builder"
            );

        };


    // =====================================================
    // CANCELAR CARGA
    // =====================================================

    const handleCancelLoad =
        () => {

            setShowLoadModal(
                false
            );


            setPendingBuild(
                null
            );

        };


    // =====================================================
    // CONFIRMAR CARGA
    // =====================================================

    const handleConfirmLoad =
        () => {

            if (!pendingBuild) {
                return;
            }


            saveBuild(
                pendingBuild.build
            );


            setShowLoadModal(
                false
            );


            setPendingBuild(
                null
            );


            navigate(
                "/builder"
            );

        };


    // =====================================================
    // CREAR NUEVA CONFIGURACIÓN
    // =====================================================

    const handleCreate =
        () => {

            navigate(
                "/builder"
            );

        };


    // =====================================================
    // LIMPIAR BÚSQUEDA
    // =====================================================

    const handleClearSearch =
        () => {

            setSearchTerm("");

        };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="saved-builds-wrapper">


            {/* =================================================
                HEADER GLOBAL
            ================================================= */}

            <Header />


            {/* =================================================
                PÁGINA
            ================================================= */}

            <main className="saved-builds-page">


                {/* =================================================
                    DECORACIÓN DE FONDO
                ================================================= */}

                <div
                    className="
                        saved-builds-orb
                        saved-builds-orb-one
                    "
                />


                <div
                    className="
                        saved-builds-orb
                        saved-builds-orb-two
                    "
                />


                {/* =================================================
                    CONTENIDO
                ================================================= */}

                <div className="saved-builds-content">


                    {/* =================================================
                        HEADER
                    ================================================= */}

                    <motion.div
                        variants={pageTransition}
                        initial="hidden"
                        animate="visible"
                    >
                        <SavedBuildsHeader />
                    </motion.div>


                    {/* =================================================
                        ESTADÍSTICAS
                    ================================================= */}

                    {
                        savedBuilds.length > 0 && (

                            <motion.div
                                variants={statsTransition}
                                initial="hidden"
                                animate="visible"
                            >
                                <SavedBuildsStats
                                    count={savedBuilds.length}
                                    configuredComponents={configuredComponents}
                                    lastConfiguration={lastConfiguration}
                                />
                            </motion.div>

                        )
                    }


                    {/* =================================================
                        ESTADO VACÍO
                    ================================================= */}

                    {
                        savedBuilds.length === 0 && (

                            <SavedBuildsEmpty
                                onCreate={
                                    handleCreate
                                }
                            />

                        )
                    }


                    {/* =================================================
                        CONFIGURACIONES
                    ================================================= */}

                    {
                        savedBuilds.length > 0 && (

                            <>


                                {/* =====================================
                                    TOOLBAR
                                ====================================== */}

                                <motion.div
                                    variants={listTransition}
                                    initial="hidden"
                                    animate="visible"
                                >

                                    <SavedBuildsToolbar

                                        searchTerm={
                                            searchTerm
                                        }

                                        onSearchChange={
                                            setSearchTerm
                                        }

                                        sortBy={
                                            sortBy
                                        }

                                        onSortChange={
                                            setSortBy
                                        }

                                        viewMode={
                                            viewMode
                                        }

                                        onViewModeChange={
                                            setViewMode
                                        }

                                    />

                                </motion.div>


                                {/* =====================================
                                    RESULTADOS
                                ====================================== */}

                                {
                                    hasSearchResults ? (

                                        <section
                                            className={
                                                `saved-builds-list ${viewMode === "grid"
                                                    ? "saved-builds-list-grid"
                                                    : "saved-builds-list-list"
                                                }`
                                            }
                                        >

                                            {
                                                sortedBuilds.map(
                                                    (
                                                        saved,
                                                        index
                                                    ) => (

                                                        <motion.div
                                                            custom={index}
                                                            variants={cardTransition}
                                                            initial="hidden"
                                                            whileInView="visible"
                                                            viewport={{
                                                                once: true,
                                                                amount: 0.15
                                                            }}
                                                        >

                                                            <SavedBuildCard

                                                                key={
                                                                    saved.id
                                                                }

                                                                saved={
                                                                    saved
                                                                }

                                                                index={
                                                                    index
                                                                }

                                                                onLoad={
                                                                    handleLoad
                                                                }

                                                                onDelete={
                                                                    handleDelete
                                                                }

                                                                onViewComponents={
                                                                    setSelectedBuildForDetails
                                                                }

                                                            />

                                                        </motion.div>

                                                    )
                                                )
                                            }

                                        </section>

                                    ) : (

                                        <section className="saved-builds-no-results">

                                            <div className="saved-builds-no-results-icon">

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >

                                                    <circle
                                                        cx="11"
                                                        cy="11"
                                                        r="7"
                                                    />

                                                    <path
                                                        d="m20 20-4-4"
                                                    />

                                                    <path
                                                        d="M8.5 8.5 13.5 13.5"
                                                    />

                                                    <path
                                                        d="M13.5 8.5 8.5 13.5"
                                                    />

                                                </svg>

                                            </div>


                                            <div className="saved-builds-no-results-content">

                                                <strong>
                                                    No encontramos configuraciones
                                                </strong>


                                                <span>

                                                    No hay ninguna configuración
                                                    que coincida con

                                                    <b>
                                                        {" "}
                                                        "{searchTerm}"
                                                    </b>

                                                </span>


                                                <button
                                                    type="button"
                                                    onClick={
                                                        handleClearSearch
                                                    }
                                                >

                                                    Limpiar búsqueda

                                                </button>

                                            </div>

                                        </section>

                                    )
                                }


                                {/* =====================================
                                    CREAR NUEVA
                                ====================================== */}

                                {
                                    !isSearching && (

                                        <motion.div
                                            variants={listTransition}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{
                                                once: true,
                                                amount: 0.15
                                            }}
                                        >

                                            <SavedBuildsCreate
                                                onCreate={
                                                    handleCreate
                                                }
                                            />

                                        </motion.div>

                                    )
                                }


                            </>

                        )
                    }


                </div>


            </main>


            {/* =================================================
                FOOTER
            ================================================= */}

            <Footer />


            {/* =================================================
                MODAL — CARGAR
            ================================================= */}

            {
                showLoadModal && (

                    <LoadBuildModal

                        savedBuild={
                            pendingBuild
                        }

                        onCancel={
                            handleCancelLoad
                        }

                        onConfirm={
                            handleConfirmLoad
                        }

                    />

                )
            }


            {/* =================================================
                MODAL — ELIMINAR
            ================================================= */}

            {
                showDeleteModal && (

                    <DeleteBuildModal

                        savedBuild={
                            pendingDelete
                        }

                        onCancel={
                            handleCancelDelete
                        }

                        onConfirm={
                            handleConfirmDelete
                        }

                    />

                )
            }


            {/* =================================================
                MODAL — VER COMPONENTES
            ================================================= */}

            {
                selectedBuildForDetails && (

                    <SavedBuildDetailsModal

                        savedBuild={
                            selectedBuildForDetails
                        }

                        onClose={
                            () => setSelectedBuildForDetails(null)
                        }

                        onLoad={
                            handleLoad
                        }

                    />

                )
            }


        </div>

    );

}


export default SavedBuilds;