export interface Product {
  slug: string;
  sku: string;
  categoria: string;
  nombre: string;
  precio: string;
  descripcion: string;
  imagen: string;
  alt: string;
  tallas?: string[];
  stock: number;
}

// Catálogo sintético para revisar la experiencia de tienda.
// No representa stock real ni precios aprobados por el club.
export const products: Product[] = [
  {
    slug: "camiseta-local-2026",
    sku: "HOR-CAM-LOC-26",
    categoria: "Local 2026",
    nombre: "Camiseta Local",
    precio: "$39.990",
    descripcion: "Rojo de local. Tejido liviano para partido y tribuna.",
    imagen: "/images/shop/camiseta-local.svg",
    alt: "Camiseta local roja de Horcones RC.",
    tallas: ["S", "M", "L", "XL", "XXL"],
    stock: 24,
  },
  {
    slug: "camiseta-visita-2026",
    sku: "HOR-CAM-VIS-26",
    categoria: "Visita 2026",
    nombre: "Camiseta Visita",
    precio: "$39.990",
    descripcion: "Blanco y rojo. La equipación para jugar afuera.",
    imagen: "/images/shop/camiseta-visita.svg",
    alt: "Camiseta de visita blanca y roja de Horcones RC.",
    tallas: ["S", "M", "L", "XL", "XXL"],
    stock: 18,
  },
  {
    slug: "camiseta-entrenamiento",
    sku: "HOR-CAM-ENT-26",
    categoria: "Entrenamiento",
    nombre: "Camiseta Entrenamiento",
    precio: "$29.990",
    descripcion: "Negro y rojo. Para entrenar todos los días.",
    imagen: "/images/shop/camiseta-entrenamiento.svg",
    alt: "Camiseta de entrenamiento negra y roja de Horcones RC.",
    tallas: ["S", "M", "L", "XL", "XXL"],
    stock: 32,
  },
  {
    slug: "short-local-2026",
    sku: "HOR-SHO-LOC-26",
    categoria: "Local 2026",
    nombre: "Short Local",
    precio: "$24.990",
    descripcion: "Short de juego rojo con detalle blanco.",
    imagen: "/images/shop/short-local.svg",
    alt: "Short de juego rojo de Horcones RC.",
    tallas: ["S", "M", "L", "XL"],
    stock: 20,
  },
  {
    slug: "short-entrenamiento",
    sku: "HOR-SHO-ENT-26",
    categoria: "Entrenamiento",
    nombre: "Short Entrenamiento",
    precio: "$19.990",
    descripcion: "Short negro de entrenamiento con cintura elástica.",
    imagen: "/images/shop/short-entrenamiento.svg",
    alt: "Short negro de entrenamiento de Horcones RC.",
    tallas: ["S", "M", "L", "XL"],
    stock: 15,
  },
  {
    slug: "tazon-horcones",
    sku: "HOR-TAZ-001",
    categoria: "Accesorios",
    nombre: "Tazón Horcones",
    precio: "$8.990",
    descripcion: "Tazón de cerámica con escudo del club.",
    imagen: "/images/shop/tazon-horcones.svg",
    alt: "Tazón blanco con escudo de Horcones RC.",
    stock: 40,
  },
  {
    slug: "llavero-escudo",
    sku: "HOR-LLA-001",
    categoria: "Accesorios",
    nombre: "Llavero Escudo",
    precio: "$4.990",
    descripcion: "Llavero metálico con el escudo del club.",
    imagen: "/images/shop/llavero-escudo.svg",
    alt: "Llavero metálico con escudo de Horcones RC.",
    stock: 60,
  },
];
