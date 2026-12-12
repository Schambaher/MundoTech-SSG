
export const categorias = [
    {
        categoria: "Audio",
        imagen: "./image/audio.png"
    },
    {
        categoria: "Celulares",
        imagen: "./image/celulares.png"
    },
    {
        categoria: "Gamer",
        imagen: "./image/gamer.png"
    },
    {
        categoria: "Computadoras",
        imagen: "./image/computadoras.png"
    },
    {
        categoria: "Smart Home",
        imagen: "./image/smart home.png"
    },
    {
        categoria: "Electrodomésticos",
        imagen: "./image/electrodomesticos.png"
    }
]
export const productos = [
    // AUDIO
    {
        nombre: "Audífonos NovaSound Pro",
        descripcion: "Audífonos inalámbricos para escuchar música y realizar llamadas.",
        imagen: "./image/audifonos novasound pro.png",
        precio: 249.90,
        caracteristicas: [
            "Conexión Bluetooth",
            "Cancelación activa de ruido",
            "Autonomía de hasta 30 horas",
            "Micrófono integrado",
            "Diseño plegable"
        ],
        categoria: categorias[0].categoria,
        favorito: 5,
        esDisponible: true
    },
    {
        nombre: "Parlante Wave Mini",
        descripcion: "Parlante portátil para disfrutar de tu música fuera de casa.",
        imagen: "./image/parlante wave mini.png",
        precio: 99.90,
        caracteristicas: [
            "Potencia de 10 W",
            "Conexión Bluetooth",
            "Resistencia a salpicaduras",
            "Autonomía de hasta 12 horas",
            "Carga mediante USB-C"
        ],
        categoria: categorias[0].categoria,
        favorito: 4,
        esDisponible: true
    },
    {
        nombre: "Barra de Sonido Cinema Plus",
        descripcion: "Barra de sonido para mejorar el audio de películas y series.",
        imagen: "./image/barra de sonido cinema plus.png",
        precio: 599.90,
        caracteristicas: [
            "Potencia de 120 W",
            "Subwoofer inalámbrico",
            "Entrada HDMI ARC",
            "Conexión Bluetooth",
            "Control remoto incluido"
        ],
        categoria: categorias[0].categoria,
        favorito: 5,
        esDisponible: false
    },
    {
        nombre: "Auriculares AirBeat Lite",
        descripcion: "Auriculares compactos para acompañarte en tus actividades diarias.",
        imagen: "./image/auriculares airbeat lite.png",
        precio: 129.90,
        caracteristicas: [
            "Conexión Bluetooth",
            "Estuche de carga",
            "Controles táctiles",
            "Micrófono para llamadas",
            "Almohadillas intercambiables"
        ],
        categoria: categorias[0].categoria,
        favorito: 3,
        esDisponible: true
    },
    {
        nombre: "Micrófono Voice Studio",
        descripcion: "Micrófono de escritorio para grabaciones, clases y videollamadas.",
        imagen: "./image/microfono voice studio.png",
        precio: 179.90,
        caracteristicas: [
            "Conexión USB",
            "Patrón cardioide",
            "Botón para silenciar",
            "Soporte de escritorio",
            "Salida para auriculares"
        ],
        categoria: categorias[0].categoria,
        favorito: 2,
        esDisponible: true
    },

    // CELULARES
    {
        nombre: "Celular Nova X10",
        descripcion: "Celular para fotografías, redes sociales y tareas cotidianas.",
        imagen: "./image/Nova X10 plateado, vista frontal y trasera-1.png",
        precio: 999.90,
        caracteristicas: [
            "Pantalla de 6.5 pulgadas",
            "Memoria RAM de 8 GB",
            "Almacenamiento de 256 GB",
            "Cámara principal de 50 MP",
            "Batería de 5000 mAh"
        ],
        categoria: categorias[1].categoria,
        favorito: 5,
        esDisponible: true
    },
    {
        nombre: "Celular Orbit Lite",
        descripcion: "Celular sencillo para comunicarte y utilizar tus aplicaciones favoritas.",
        imagen: "./image/Orbit Lite azul, frontal y trasera.png",
        precio: 499.90,
        caracteristicas: [
            "Pantalla de 6.4 pulgadas",
            "Memoria RAM de 4 GB",
            "Almacenamiento de 128 GB",
            "Cámara principal de 13 MP",
            "Batería de 4500 mAh"
        ],
        categoria: categorias[1].categoria,
        favorito: 3,
        esDisponible: true
    },
    {
        nombre: "Celular Zenith Pro",
        descripcion: "Celular con amplio almacenamiento para fotografía y multitarea.",
        imagen: "./image/Smartphone grafito premium con triple cámara-3.png",
        precio: 1899.90,
        caracteristicas: [
            "Pantalla AMOLED de 6.7 pulgadas",
            "Memoria RAM de 12 GB",
            "Almacenamiento de 512 GB",
            "Cámara principal de 108 MP",
            "Carga rápida de 65 W"
        ],
        categoria: categorias[1].categoria,
        favorito: 5,
        esDisponible: false
    },
    {
        nombre: "Celular Terra Mini",
        descripcion: "Celular compacto para quienes buscan comodidad y facilidad de uso.",
        imagen: "./image/Smartphone verde salvia, vistas frontal y trasera-4.png",
        precio: 749.90,
        caracteristicas: [
            "Pantalla de 5.9 pulgadas",
            "Memoria RAM de 6 GB",
            "Almacenamiento de 128 GB",
            "Lector de huellas lateral",
            "Batería de 4000 mAh"
        ],
        categoria: categorias[1].categoria,
        favorito: 2,
        esDisponible: true
    },
    {
        nombre: "Celular Pulse 5G",
        descripcion: "Celular con conectividad 5G para entretenimiento y comunicación.",
        imagen: "./image/Smartphone violeta, vista frontal y trasera-2.png",
        precio: 1299.90,
        caracteristicas: [
            "Pantalla de 6.6 pulgadas y 120 Hz",
            "Memoria RAM de 8 GB",
            "Almacenamiento de 256 GB",
            "Conectividad 5G",
            "Batería de 5000 mAh"
        ],
        categoria: categorias[1].categoria,
        favorito: 4,
        esDisponible: true
    },

    // GAMER
    {
        nombre: "Teclado Titan RGB",
        descripcion: "Teclado mecánico para jugar y escribir con comodidad.",
        imagen: "./image/Teclado mecánico negro con RGB y reposamuñecas-9.png",
        precio: 199.90,
        caracteristicas: [
            "Interruptores mecánicos",
            "Iluminación RGB",
            "Distribución en español",
            "Conexión USB-C",
            "Reposamuñecas desmontable"
        ],
        categoria: categorias[2].categoria,
        favorito: 5,
        esDisponible: true
    },
    {
        nombre: "Mouse Phantom",
        descripcion: "Mouse con sensibilidad ajustable para distintos estilos de juego.",
        imagen: "./image/Ratón gaming negro con RGB sutil-5.png",
        precio: 119.90,
        caracteristicas: [
            "Sensor óptico de hasta 16000 DPI",
            "Seis botones programables",
            "Iluminación RGB",
            "Conexión USB",
            "Peso de 75 gramos"
        ],
        categoria: categorias[2].categoria,
        favorito: 4,
        esDisponible: true
    },
    {
        nombre: "Monitor Vortex 27",
        descripcion: "Monitor para disfrutar de videojuegos con una imagen fluida.",
        imagen: "./image/Monitor gaming de 27 pulgadas-7.png",
        precio: 1099.90,
        caracteristicas: [
            "Pantalla de 27 pulgadas",
            "Resolución QHD",
            "Frecuencia de 165 Hz",
            "Panel IPS",
            "Entradas HDMI y DisplayPort"
        ],
        categoria: categorias[2].categoria,
        favorito: 5,
        esDisponible: false
    },
    {
        nombre: "Mando NovaPad",
        descripcion: "Control inalámbrico para jugar cómodamente en computadora.",
        imagen: "./image/Mando inalámbrico negro para PC-8.png",
        precio: 159.90,
        caracteristicas: [
            "Conexión Bluetooth y USB",
            "Compatible con Windows",
            "Vibración integrada",
            "Batería recargable",
            "Botones traseros configurables"
        ],
        categoria: categorias[2].categoria,
        favorito: 3,
        esDisponible: true
    },
    {
        nombre: "Mousepad Arena XL",
        descripcion: "Superficie amplia para colocar el teclado y mover el mouse.",
        imagen: "./image/Alfombrilla XL de tela gris carbón-6.png",
        precio: 49.90,
        caracteristicas: [
            "Medidas de 90 × 40 cm",
            "Base antideslizante",
            "Bordes cosidos",
            "Superficie de tela",
            "Grosor de 4 mm"
        ],
        categoria: categorias[2].categoria,
        favorito: 1,
        esDisponible: true
    },

    // COMPUTADORAS
    {
        nombre: "Laptop NovaBook 15",
        descripcion: "Laptop para estudiar, trabajar y disfrutar de contenido multimedia.",
        imagen: "./image/Portátil plateado de 15,6 pulgadas-11.png",
        precio: 2499.90,
        caracteristicas: [
            "Pantalla de 15.6 pulgadas Full HD",
            "Procesador Intel Core i5",
            "Memoria RAM de 16 GB",
            "Almacenamiento SSD de 512 GB",
            "Sistema operativo Windows 11"
        ],
        categoria: categorias[3].categoria,
        favorito: 4,
        esDisponible: true
    },
    {
        nombre: "Laptop AeroBook 14",
        descripcion: "Laptop ligera para trabajar y estudiar desde distintos lugares.",
        imagen: "./image/Portátil gris ultraligero con pantalla turquesa-13.png",
        precio: 2799.90,
        caracteristicas: [
            "Pantalla de 14 pulgadas Full HD",
            "Procesador AMD Ryzen 5",
            "Memoria RAM de 16 GB",
            "Almacenamiento SSD de 512 GB",
            "Peso de 1.3 kg"
        ],
        categoria: categorias[3].categoria,
        favorito: 5,
        esDisponible: true
    },
    {
        nombre: "PC WorkStation Core",
        descripcion: "Computadora de escritorio para tareas de oficina y multitarea.",
        imagen: "./image/Torre de sobremesa negra profesional-14.png",
        precio: 3599.90,
        caracteristicas: [
            "Procesador Intel Core i7",
            "Memoria RAM de 32 GB",
            "Almacenamiento SSD de 1 TB",
            "Conectividad Wi-Fi",
            "Sistema operativo Windows 11"
        ],
        categoria: categorias[3].categoria,
        favorito: 4,
        esDisponible: false
    },
    {
        nombre: "Mini PC Cube",
        descripcion: "Computadora compacta para escritorios con poco espacio.",
        imagen: "./image/Mini PC cúbico plateado con puertos-10.png",
        precio: 1199.90,
        caracteristicas: [
            "Procesador Intel Core i3",
            "Memoria RAM de 8 GB",
            "Almacenamiento SSD de 256 GB",
            "Dos salidas HDMI",
            "Conectividad Wi-Fi y Bluetooth"
        ],
        categoria: categorias[3].categoria,
        favorito: 2,
        esDisponible: true
    },
    {
        nombre: "Computadora All in One Vision",
        descripcion: "Computadora integrada en la pantalla para mantener el escritorio ordenado.",
        imagen: "./image/Ordenador todo en uno blanco-12.png",
        precio: 2899.90,
        caracteristicas: [
            "Pantalla de 23.8 pulgadas Full HD",
            "Procesador AMD Ryzen 5",
            "Memoria RAM de 16 GB",
            "Almacenamiento SSD de 512 GB",
            "Cámara web integrada"
        ],
        categoria: categorias[3].categoria,
        favorito: 3,
        esDisponible: true
    },

    // SMART HOME
    {
        nombre: "Foco Inteligente Lumi",
        descripcion: "Foco para personalizar la iluminación de tus espacios.",
        imagen: "./image/Bombilla LED inteligente con base E27-19.png",
        precio: 39.90,
        caracteristicas: [
            "Conexión Wi-Fi de 2.4 GHz",
            "Colores RGB",
            "Brillo regulable",
            "Programación de horarios",
            "Rosca E27"
        ],
        categoria: categorias[4].categoria,
        favorito: 5,
        esDisponible: true
    },
    {
        nombre: "Enchufe Smart Plug",
        descripcion: "Enchufe para controlar el encendido de aparatos desde una aplicación.",
        imagen: "./image/Enchufe inteligente blanco-17.png",
        precio: 59.90,
        caracteristicas: [
            "Conexión Wi-Fi de 2.4 GHz",
            "Control desde el celular",
            "Temporizador programable",
            "Medición de consumo",
            "Botón de encendido manual"
        ],
        categoria: categorias[4].categoria,
        favorito: 4,
        esDisponible: true
    },
    {
        nombre: "Cámara HomeView",
        descripcion: "Cámara de interior para observar tu hogar desde el celular.",
        imagen: "./image/Cámara de seguridad blanca con base giratoria-15.png",
        precio: 149.90,
        caracteristicas: [
            "Resolución Full HD",
            "Visión nocturna",
            "Detección de movimiento",
            "Audio bidireccional",
            "Almacenamiento en tarjeta microSD"
        ],
        categoria: categorias[4].categoria,
        favorito: 5,
        esDisponible: false
    },
    {
        nombre: "Sensor DoorSense",
        descripcion: "Sensor que envía avisos cuando se abre una puerta o ventana.",
        imagen: "./image/Sensor magnético de puerta blanco-18.png",
        precio: 49.90,
        caracteristicas: [
            "Detección de apertura y cierre",
            "Conexión Zigbee",
            "Requiere un hub compatible",
            "Funcionamiento con batería",
            "Instalación mediante adhesivo"
        ],
        categoria: categorias[4].categoria,
        favorito: 2,
        esDisponible: true
    },
    {
        nombre: "Tira LED ColorHome",
        descripcion: "Iluminación decorativa para personalizar habitaciones y escritorios.",
        imagen: "./image/Tira LED RGB de 5 metros-16.png",
        precio: 79.90,
        caracteristicas: [
            "Longitud de 5 metros",
            "Colores RGB",
            "Conexión Wi-Fi de 2.4 GHz",
            "Brillo ajustable",
            "Adhesivo en la parte posterior"
        ],
        categoria: categorias[4].categoria,
        favorito: 3,
        esDisponible: true
    },

    // ELECTRODOMÉSTICOS
    {
        nombre: "Freidora de Aire Crisp",
        descripcion: "Freidora de aire para preparar comidas con circulación de aire caliente.",
        imagen: "./image/Freidora de aire negra de 5 litros-23.png",
        precio: 299.90,
        caracteristicas: [
            "Capacidad de 5 litros",
            "Potencia de 1500 W",
            "Panel digital",
            "Temperatura ajustable",
            "Canasta extraíble"
        ],
        categoria: categorias[5].categoria,
        favorito: 5,
        esDisponible: true
    },
    {
        nombre: "Licuadora MixPro",
        descripcion: "Licuadora para preparar jugos, batidos y mezclas.",
        imagen: "./image/Licuadora de sobremesa de 1,5 litros-24.png",
        precio: 159.90,
        caracteristicas: [
            "Potencia de 800 W",
            "Jarra de 1.5 litros",
            "Tres velocidades",
            "Función de pulso",
            "Cuchillas de acero inoxidable"
        ],
        categoria: categorias[5].categoria,
        favorito: 4,
        esDisponible: true
    },
    {
        nombre: "Cafetera Aroma",
        descripcion: "Cafetera de filtro para preparar café y compartirlo en casa.",
        imagen: "./image/Cafetera negra con jarra de vidrio-22.png",
        precio: 129.90,
        caracteristicas: [
            "Capacidad de 1.2 litros",
            "Filtro reutilizable",
            "Sistema antigoteo",
            "Placa para mantener el calor",
            "Apagado automático"
        ],
        categoria: categorias[5].categoria,
        favorito: 3,
        esDisponible: false
    },
    {
        nombre: "Microondas QuickHeat",
        descripcion: "Microondas para calentar y descongelar alimentos.",
        imagen: "./image/Microondas blanco compacto de 20 litros-20.png",
        precio: 349.90,
        caracteristicas: [
            "Capacidad de 20 litros",
            "Potencia de 700 W",
            "Cinco niveles de potencia",
            "Función de descongelado",
            "Plato giratorio"
        ],
        categoria: categorias[5].categoria,
        favorito: 4,
        esDisponible: true
    },
    {
        nombre: "Hervidor AquaHeat",
        descripcion: "Hervidor eléctrico para preparar agua caliente para tus bebidas.",
        imagen: "./image/Hervidor eléctrico de acero inoxidable-21.png",
        precio: 89.90,
        caracteristicas: [
            "Capacidad de 1.7 litros",
            "Potencia de 1800 W",
            "Apagado automático",
            "Base giratoria de 360 grados",
            "Indicador de nivel de agua"
        ],
        categoria: categorias[5].categoria,
        favorito: 1,
        esDisponible: true
    }
];