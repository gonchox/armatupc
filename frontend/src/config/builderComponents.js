// =====================================================
// COMPONENTES PRINCIPALES
// =====================================================

export const mainComponents = [

    {
        key: "cpu",
        name: "CPU",
        description: "Procesador",
        icon: "🧠",
        selectorType: "cpu"
    },

    {
        key: "cooler",
        name: "CPU Cooler",
        description: "Refrigeración",
        icon: "❄️",
        selectorType: "cpu-cooler"
    },

    {
        key: "motherboard",
        name: "Motherboard",
        description: "Placa madre",
        icon: "🖥️",
        selectorType: "motherboard"
    },

    {
        key: "memory",
        name: "Memoria",
        description: "RAM",
        icon: "💾",
        selectorType: "memoria",
        multiple: true
    },

    {
        key: "storage",
        name: "Almacenamiento",
        description: "SSD / NVMe",
        icon: "💿",
        selectorType: "storage",
        multiple: true
    },

    {
        key: "gpu",
        name: "Video Card",
        description: "Tarjeta gráfica",
        icon: "🎮",
        selectorType: "video-card"
    },

    {
        key: "case",
        name: "Case",
        description: "Gabinete",
        icon: "🖥️",
        selectorType: "case"
    },

    {
        key: "psu",
        name: "Power Supply",
        description: "Fuente de poder",
        icon: "⚡",
        selectorType: "power-supply"
    }

];


// =====================================================
// COMPONENTES OPCIONALES
// =====================================================

export const optionalComponents = [

    {
        key: "monitor",
        name: "Monitor",
        description: "Pantalla",
        icon: "🖥️",
        selectorType: "monitor"
    },

    {
        key: "keyboard",
        name: "Teclado",
        description: "Periférico",
        icon: "⌨️",
        selectorType: "teclado"
    },

    {
        key: "mouse",
        name: "Mouse",
        description: "Periférico",
        icon: "🖱️",
        selectorType: "mouse"
    },

    {
        key: "ups",
        name: "Estabilizador",
        description: "Protección eléctrica",
        icon: "🔌",
        selectorType: "estabilizador-ups"
    }

];


// =====================================================
// TODOS LOS COMPONENTES
// =====================================================

export const allComponents = [
    ...mainComponents,
    ...optionalComponents
];