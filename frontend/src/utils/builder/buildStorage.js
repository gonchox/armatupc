// =========================================================
// BUILD STORAGE
// =========================================================

const STORAGE_KEY =
    "armatupc-build";


const SAVED_BUILDS_KEY =
    "armatupc-saved-builds";


// =========================================================
// OBTENER BUILD ACTUAL
// =========================================================

export const getSavedBuild = () => {

    try {

        const saved =
            sessionStorage.getItem(
                STORAGE_KEY
            );


        if (!saved) {

            return {};

        }


        const parsed =
            JSON.parse(
                saved
            );


        if (
            !parsed ||
            typeof parsed !== "object" ||
            Array.isArray(parsed)
        ) {

            return {};

        }


        return parsed;

    } catch (error) {

        console.error(
            "Error al recuperar el build:",
            error
        );


        return {};

    }

};


// =========================================================
// GUARDAR BUILD ACTUAL
// =========================================================

export const saveBuild = (
    build
) => {

    try {

        sessionStorage.setItem(

            STORAGE_KEY,

            JSON.stringify(
                build || {}
            )

        );


        // =====================================================
        // NOTIFICAR QUE EL BUILD CAMBIÓ
        // =====================================================

        window.dispatchEvent(
            new Event(
                "armatupc-build-updated"
            )
        );


    } catch (error) {

        console.error(
            "Error al guardar el build:",
            error
        );

    }

};


// =========================================================
// ELIMINAR BUILD ACTUAL
// =========================================================

export const clearSavedBuild = () => {

    try {

        sessionStorage.removeItem(
            STORAGE_KEY
        );


        // =====================================================
        // NOTIFICAR QUE EL BUILD CAMBIÓ
        // =====================================================

        window.dispatchEvent(
            new Event(
                "armatupc-build-updated"
            )
        );


    } catch (error) {

        console.error(
            "Error al eliminar el build:",
            error
        );

    }

};


// =========================================================
// OBTENER CONFIGURACIONES GUARDADAS
// =========================================================

export const getSavedBuilds = () => {

    try {

        const saved =
            localStorage.getItem(
                SAVED_BUILDS_KEY
            );


        if (!saved) {

            return [];

        }


        const parsed =
            JSON.parse(
                saved
            );


        if (
            !Array.isArray(parsed)
        ) {

            return [];

        }


        return parsed;

    } catch (error) {

        console.error(
            "Error al recuperar configuraciones:",
            error
        );


        return [];

    }

};


// =========================================================
// GUARDAR CONFIGURACIÓN CON NOMBRE
// =========================================================

export const saveNamedBuild = (
    name,
    build
) => {

    if (
        !name ||
        !build
    ) {

        return null;

    }


    try {

        const savedBuilds =
            getSavedBuilds();


        const now =
            new Date().toISOString();


        const newBuild = {

            id:
                `${Date.now()}-${Math.random()
                    .toString(36)
                    .substring(2, 9)}`,

            name:
                name.trim(),

            build: {

                ...build

            },

            createdAt:
                now,

            updatedAt:
                now

        };


        const updatedBuilds = [

            newBuild,

            ...savedBuilds

        ];


        localStorage.setItem(

            SAVED_BUILDS_KEY,

            JSON.stringify(
                updatedBuilds
            )

        );


        return newBuild;

    } catch (error) {

        console.error(
            "Error al guardar configuración:",
            error
        );


        return null;

    }

};


// =========================================================
// ACTUALIZAR CONFIGURACIÓN
// =========================================================

export const updateSavedBuild = (
    id,
    name,
    build
) => {

    if (
        !id ||
        !build
    ) {

        return null;

    }


    try {

        const savedBuilds =
            getSavedBuilds();


        const index =
            savedBuilds.findIndex(
                item =>
                    item.id === id
            );


        if (
            index === -1
        ) {

            return null;

        }


        const updatedBuild = {

            ...savedBuilds[index],

            name:
                name?.trim() ||
                savedBuilds[index].name,

            build: {

                ...build

            },

            updatedAt:
                new Date().toISOString()

        };


        savedBuilds[index] =
            updatedBuild;


        localStorage.setItem(

            SAVED_BUILDS_KEY,

            JSON.stringify(
                savedBuilds
            )

        );


        return updatedBuild;

    } catch (error) {

        console.error(
            "Error al actualizar configuración:",
            error
        );


        return null;

    }

};


// =========================================================
// ELIMINAR CONFIGURACIÓN GUARDADA
// =========================================================

export const deleteSavedBuild = (
    id
) => {

    if (
        !id
    ) {

        return false;

    }


    try {

        const savedBuilds =
            getSavedBuilds();


        const updatedBuilds =
            savedBuilds.filter(
                item =>
                    item.id !== id
            );


        localStorage.setItem(

            SAVED_BUILDS_KEY,

            JSON.stringify(
                updatedBuilds
            )

        );


        return true;

    } catch (error) {

        console.error(
            "Error al eliminar configuración:",
            error
        );


        return false;

    }

};


// =========================================================
// OBTENER UNA CONFIGURACIÓN POR ID
// =========================================================

export const getSavedBuildById = (
    id
) => {

    if (
        !id
    ) {

        return null;

    }


    const savedBuilds =
        getSavedBuilds();


    return (

        savedBuilds.find(
            item =>
                item.id === id
        ) || null

    );

};


// =========================================================
// LIMPIAR TODAS LAS CONFIGURACIONES GUARDADAS
// =========================================================

export const clearSavedBuilds = () => {

    try {

        localStorage.removeItem(
            SAVED_BUILDS_KEY
        );

        return true;

    } catch (error) {

        console.error(
            "Error al eliminar configuraciones:",
            error
        );

        return false;

    }

};