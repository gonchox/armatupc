// =========================================================
// BUILD STORAGE
// =========================================================

const STORAGE_KEY =
    "armatupc-build";


// =========================================================
// OBTENER BUILD GUARDADO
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
            JSON.parse(saved);


        if (
            !parsed ||
            typeof parsed !== "object"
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
// GUARDAR BUILD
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

    } catch (error) {

        console.error(
            "Error al guardar el build:",
            error
        );

    }

};


// =========================================================
// ELIMINAR BUILD GUARDADO
// =========================================================

export const clearSavedBuild = () => {

    try {

        sessionStorage.removeItem(
            STORAGE_KEY
        );

    } catch (error) {

        console.error(
            "Error al eliminar el build:",
            error
        );

    }

};