// =========================================================
// IMAGE PRELOADER
// =========================================================

const imageCache = new Map();


export const preloadImage = (src) => {

    if (!src) {
        return Promise.resolve();
    }


    // Si ya está cargada o cargándose
    if (imageCache.has(src)) {
        return imageCache.get(src);
    }


    const promise = new Promise((resolve) => {

        const img = new Image();

        img.src = src;


        const finish = () => {

            resolve(img);

        };


        img.onload = async () => {

            try {

                // Esperamos a que el navegador termine
                // de decodificar la imagen.

                if (img.decode) {
                    await img.decode();
                }

            } catch (error) {

                // Si decode falla, la imagen igualmente
                // ya fue descargada.

            }

            finish();

        };


        img.onerror = () => {

            resolve(null);

        };

    });


    imageCache.set(src, promise);

    return promise;
};