// =========================================================
// CONFIGURACIÓN DE COMPONENTES DEL SELECTOR
// =========================================================

export const componentCategories = {

    // =====================================================
    // CPU
    // =====================================================

    cpu: {
        name: "CPU",
        slug: "cpu",

        filters: [
            {
                key: "brandName",
                label: "Marca"
            },
            {
                key: "socket",
                label: "Socket"
            },
            {
                key: "cores",
                label: "Núcleos"
            },
            {
                key: "price",
                label: "Precio"
            }
        ]
    },


    // =====================================================
    // REFRIGERACIÓN CPU
    // =====================================================

    "cpu-cooler": {
        name: "REFRIGERACION CPU",
        slug: "refrigeración_cpu",

        filters: [
            {
                key: "brandName",
                label: "Marca"
            },
            {
                key: "type",
                label: "Tipo"
            },
            {
                key: "fanSize",
                label: "Ventiladores"
            },
            {
                key: "radiatorSize",
                label: "Radiador"
            },
            {
                key: "price",
                label: "Precio"
            }
        ]
    },


    // =====================================================
    // MOTHERBOARD
    // =====================================================

    motherboard: {
        name: "Motherboard",
        slug: "motherboard",

        filters: [
            {
                key: "brandName",
                label: "Marca"
            },
            {
                key: "socket",
                label: "Socket"
            },
            {
                key: "chipset",
                label: "Chipset"
            },
            {
                key: "formFactor",
                label: "Formato"
            },
            {
                key: "price",
                label: "Precio"
            }
        ]
    },


    // =====================================================
    // MEMORIA RAM
    // =====================================================

    memoria: {
        name: "Memoria",
        slug: "ram",

        filters: [
            {
                key: "brandName",
                label: "Marca"
            },
            {
                key: "type",
                label: "Tipo"
            },
            {
                key: "capacity",
                label: "Capacidad"
            },
            {
                key: "speed",
                label: "Velocidad"
            },
            {
                key: "price",
                label: "Precio"
            }
        ]
    },


    // =====================================================
    // ALMACENAMIENTO
    // =====================================================

    storage: {
        name: "Almacenamiento",
        slug: "almacenamiento",

        filters: [
            {
                key: "brandName",
                label: "Marca"
            },
            {
                key: "formFactor",
                label: "Formato"
            },
            {
                key: "capacity",
                label: "Capacidad"
            },
            {
                key: "interface",
                label: "Interfaz"
            },
            {
                key: "price",
                label: "Precio"
            }
        ]
    },


    // =====================================================
    // VIDEO CARD
    // =====================================================

    "video-card": {
        name: "Video Card",
        slug: "gpu",

        filters: [
            {
                key: "brandName",
                label: "Marca"
            },
            {
                key: "chipset",
                label: "Chipset"
            },
            {
                key: "memory",
                label: "Memoria"
            },
            {
                key: "interface",
                label: "Interfaz"
            },
            {
                key: "price",
                label: "Precio"
            }
        ]
    },


    // =====================================================
    // CASE
    // =====================================================

    case: {
        name: "Case",
        slug: "case",

        filters: [
            {
                key: "brandName",
                label: "Marca"
            },
            {
                key: "formFactor",
                label: "Formato"
            },
            {
                key: "sidePanel",
                label: "Panel lateral"
            },
            {
                key: "price",
                label: "Precio"
            }
        ]
    },


    // =====================================================
    // POWER SUPPLY
    // =====================================================

    "power-supply": {
        name: "Power Supply",
        slug: "psu",

        filters: [
            {
                key: "brandName",
                label: "Marca"
            },
            {
                key: "wattage",
                label: "Potencia"
            },
            {
                key: "efficiency",
                label: "Certificación"
            },
            {
                key: "modular",
                label: "Modularidad"
            },
            {
                key: "price",
                label: "Precio"
            }
        ]
    },


    // =====================================================
    // MONITOR
    // =====================================================

    monitor: {
        name: "Monitor",
        slug: "monitor",

        filters: [
            {
                key: "brandName",
                label: "Marca"
            },
            {
                key: "screenSize",
                label: "Tamaño"
            },
            {
                key: "resolution",
                label: "Resolución"
            },
            {
                key: "refreshRate",
                label: "Frecuencia"
            },
            {
                key: "price",
                label: "Precio"
            }
        ]
    },


    // =====================================================
    // TECLADO
    // =====================================================

    teclado: {
        name: "Teclado",
        slug: "teclado",

        filters: [
            {
                key: "brandName",
                label: "Marca"
            },
            {
                key: "formFactor",
                label: "Formato"
            },
            {
                key: "connection",
                label: "Conexión"
            },
            {
                key: "price",
                label: "Precio"
            }
        ]
    },


    // =====================================================
    // MOUSE
    // =====================================================

    mouse: {
        name: "Mouse",
        slug: "mouse",

        filters: [
            {
                key: "brandName",
                label: "Marca"
            },
            {
                key: "type",
                label: "Tipo"
            },
            {
                key: "dpi",
                label: "DPI"
            },
            {
                key: "connection",
                label: "Conexión"
            },
            {
                key: "price",
                label: "Precio"
            }
        ]
    },


    // =====================================================
    // UPS
    // =====================================================

    "estabilizador-ups": {
        name: "UPS",
        slug: "ups",

        filters: [
            {
                key: "brandName",
                label: "Marca"
            },
            {
                key: "capacity",
                label: "Capacidad"
            },
            {
                key: "power",
                label: "Potencia"
            },
            {
                key: "avr",
                label: "Avr"
            },
            {
                key: "price",
                label: "Precio"
            }
        ]
    }

};