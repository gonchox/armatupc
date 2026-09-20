// =====================================================
// COMPONENTES PRINCIPALES
// =====================================================

export const mainComponents = [

    {
        key: "cpu",
        name: "CPU",
        description: "Procesador",
        icon: "/images/cpu-icon.webp",
        selectorType: "cpu"
    },

    {
        key: "cooler",
        name: "CPU Cooler",
        description: "Refrigeración",
        icon: "/images/cooler-icon.webp",
        selectorType: "cpu-cooler"
    },

    {
        key: "motherboard",
        name: "Motherboard",
        description: "Placa madre",
        icon: "/images/mb-icon.webp",
        selectorType: "motherboard"
    },

    {
        key: "memory",
        name: "Memoria",
        description: "RAM",
        icon: "/images/ram-icon.webp",
        selectorType: "memoria",
        multiple: true
    },

    {
        key: "storage",
        name: "Almacenamiento",
        description: "SSD / NVMe",
        icon: "/images/ssd-icon.webp",
        selectorType: "storage",
        multiple: true
    },

    {
        key: "gpu",
        name: "Video Card",
        description: "Tarjeta gráfica",
        icon: "/images/gpu-icon.webp",
        selectorType: "video-card"
    },

    {
        key: "case",
        name: "Case",
        description: "Gabinete",
        icon: "/images/case-icon.webp",
        selectorType: "case"
    },

    {
        key: "psu",
        name: "Power Supply",
        description: "Fuente de poder",
        icon: "/images/psu-icon.webp",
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