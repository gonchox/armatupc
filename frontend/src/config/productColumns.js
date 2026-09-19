// src/config/productColumns.js

export const categoryColumns = {

    // =========================
    // CPU
    // =========================
    cpu: [
        {
            key: "socket",
            label: "Socket",
            type: "text"
        },
        {
            key: "cores",
            label: "Núcleos",
            type: "number"
        },
        {
            key: "threads",
            label: "Hilos",
            type: "number"
        },
        {
            key: "cache",
            label: "Cache",
            type: "text"
        },
        {
            key: "tdp",
            label: "TDP",
            type: "text"
        },
        {
            key: "baseClock",
            label: "Frecuencia base",
            type: "text"
        },
        {
            key: "boostClock",
            label: "Frecuencia boost",
            type: "text"
        },
        {
            key: "architecture",
            label: "Arquitectura",
            type: "text"
        },
        {
            key: "integratedGraphics",
            label: "Gráficos integrados",
            type: "text"
        }
    ],

    // =========================
    // GPU
    // =========================
    gpu: [
        {
            key: "chipset",
            label: "Chipset",
            type: "text"
        },
        {
            key: "memory",
            label: "Memoria",
            type: "text"
        },
        {
            key: "boostClock",
            label: "Boost Clock",
            type: "number"
        },
        {
            key: "memoryBus",
            label: "Memory Bus",
            type: "number"
        },
        {
            key: "interface",
            label: "Interfaz",
            type: "text"
        },
        {
            key: "length",
            label: "Largo",
            type: "number"
        }
    ],

    // =========================
    // RAM
    // =========================
    ram: [
        {
            key: "type",
            label: "Tipo",
            type: "text"
        },
        {
            key: "speed",
            label: "Velocidad",
            type: "text"
        },
        {
            key: "latency",
            label: "Latencia",
            type: "text"
        },
        {
            key: "capacity",
            label: "Capacidad",
            type: "text"
        },
        {
            key: "kit",
            label: "Kit",
            type: "text"
        },
        {
            key: "formFactor",
            label: "Formato",
            type: "text"
        },
        {
            key: "rgb",
            label: "RGB",
            type: "boolean"
        }
    ],

    // =========================
    // MOTHERBOARD
    // =========================
    motherboard: [
        {
            key: "socket",
            label: "Socket",
            type: "text"
        },
        {
            key: "chipset",
            label: "Chipset",
            type: "text"
        },
        {
            key: "formFactor",
            label: "Formato",
            type: "text"
        },
        {
            key: "memoryType",
            label: "Tipo de memoria",
            type: "text"
        },
        {
            key: "memorySlots",
            label: "Slots de memoria",
            type: "number"
        },
        {
            key: "pcieVersion",
            label: "PCIe",
            type: "text"
        }
    ],

    // =========================
    // CASE
    // =========================
    case: [
        {
            key: "color",
            label: "Color",
            type: "text"
        },
        {
            key: "formFactor",
            label: "Formato",
            type: "text"
        },
        {
            key: "maxGpuLength",
            label: "GPU máxima",
            type: "text"
        },
        {
            key: "maxCpuCoolerHeight",
            label: "Cooler máximo",
            type: "text"
        },
        {
            key: "includedFans",
            label: "Ventiladores",
            type: "number"
        },
        {
            key: "sidePanel",
            label: "Panel lateral",
            type: "text"
        },
        {
            key: "psuPosition",
            label: "Posición PSU",
            type: "text"
        }
    ],

    // =========================
    // POWER SUPPLY / FUENTE
    // =========================
    "psu": [
        {
            key: "wattage",
            label: "Potencia",
            type: "text"
        },
        {
            key: "efficiency",
            label: "Eficiencia",
            type: "text"
        },
        {
            key: "modular",
            label: "Modular",
            type: "boolean"
        },
        {
            key: "atxVersion",
            label: "ATX",
            type: "text"
        },
        {
            key: "pcieVersion",
            label: "PCIe",
            type: "text"
        },
        {
            key: "mainConnector",
            label: "Conector principal",
            type: "text"
        },
        {
            key: "inputVoltage",
            label: "Voltaje entrada",
            type: "text"
        }
    ],

    // =========================
    // STORAGE / ALMACENAMIENTO
    // =========================
    almacenamiento: [
        {
            key: "capacity",
            label: "Capacidad",
            type: "text"
        },
        {
            key: "interface",
            label: "Interfaz",
            type: "text"
        },
        {
            key: "protocol",
            label: "Protocolo",
            type: "text"
        },
        {
            key: "formFactor",
            label: "Formato",
            type: "text"
        },
        {
            key: "readSpeed",
            label: "Lectura",
            type: "text"
        },
        {
            key: "writeSpeed",
            label: "Escritura",
            type: "text"
        }
    ],

    // =========================
    // CPU COOLER
    // =========================
    "refrigeración_cpu": [
        {
            key: "type",
            label: "Tipo",
            type: "text"
        },
        {
            key: "radiatorSize",
            label: "Radiador",
            type: "text"
        },
        {
            key: "fanSize",
            label: "Ventilador",
            type: "text"
        },
        {
            key: "fans",
            label: "Ventiladores",
            type: "number"
        },
        {
            key: "fanSpeed",
            label: "Velocidad",
            type: "text"
        },
        {
            key: "rgb",
            label: "RGB",
            type: "boolean"
        },
        {
            key: "screen",
            label: "Pantalla",
            type: "text"
        }
    ],

    // =========================
    // MONITOR
    // =========================
    monitor: [
        {
            key: "screenSize",
            label: "Tamaño",
            type: "text"
        },
        {
            key: "resolution",
            label: "Resolución",
            type: "text"
        },
        {
            key: "panelType",
            label: "Panel",
            type: "text"
        },
        {
            key: "refreshRate",
            label: "Frecuencia",
            type: "text"
        },
        {
            key: "responseTime",
            label: "Tiempo respuesta",
            type: "text"
        },
        {
            key: "adaptiveSync",
            label: "Adaptive Sync",
            type: "boolean"
        },
        {
            key: "curved",
            label: "Curvo",
            type: "boolean"
        },
        {
            key: "ports",
            label: "Puertos",
            type: "text"
        }
    ],

    // =========================
    // ESTABILIZADOR
    // =========================
    ups: [
        {
            key: "power",
            label: "Potencia",
            type: "text"
        },
        {
            key: "capacity",
            label: "Capacidad",
            type: "text"
        },
        {
            key: "outlets",
            label: "Tomacorrientes",
            type: "number"
        },
        {
            key: "avr",
            label: "AVR",
            type: "boolean"
        },
        {
            key: "surgeProtection",
            label: "Protección sobretensión",
            type: "boolean"
        },
        {
            key: "inputVoltage",
            label: "Voltaje entrada",
            type: "text"
        },
        {
            key: "outputVoltage",
            label: "Voltaje salida",
            type: "text"
        },
        {
            key: "frequency",
            label: "Frecuencia",
            type: "text"
        }


    ],

    // =========================
    // TECLADO
    // =========================
    teclado: [
        {
            key: "rgb",
            label: "RGB",
            type: "boolean"
        },
        {
            key: "switch",
            label: "Switch",
            type: "text"
        },
        {
            key: "weight",
            label: "Peso",
            type: "text"
        },
        {
            key: "connection",
            label: "Conexión",
            type: "text"
        },
        {
            key: "dimensions",
            label: "Dimensiones",
            type: "text"
        },
        {
            key: "formFactor",
            label: "Factor de forma",
            type: "text"
        },
        {
            key: "switchType",
            label: "Tipo de switch",
            type: "text"
        }
    ]
};