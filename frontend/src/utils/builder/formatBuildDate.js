// =========================================================
// FORMATEAR FECHA DE CONFIGURACIÓN
// =========================================================

export const formatBuildDate = (
    date
) => {

    if (!date) {
        return "";
    }


    try {

        const parsedDate =
            new Date(date);


        if (
            Number.isNaN(
                parsedDate.getTime()
            )
        ) {

            return "";

        }


        return new Intl.DateTimeFormat(
            "es-PE",
            {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }
        ).format(
            parsedDate
        );

    } catch {

        return "";

    }

};