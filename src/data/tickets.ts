export interface TicketTier {
  nombre: string;
  precio: string;
  descripcion: string;
  disponible: boolean;
}

export interface TicketEvent {
  id: string;
  competencia: string;
  fecha: string;
  hora: string;
  sede: string;
  local: string;
  visita: string;
  condicion: string;
  estado: "proximamente" | "agotado";
  tiers: TicketTier[];
}

export const ticketEvents: TicketEvent[] = [
  {
    id: "horcones-newman",
    competencia: "Central ARUMET",
    fecha: "Sábado 28 de noviembre",
    hora: "15:30",
    sede: "Cancha Horcones",
    local: "Horcones RC",
    visita: "Newman",
    condicion: "Local",
    estado: "proximamente",
    tiers: [
      { nombre: "General", precio: "$6.000", descripcion: "Acceso a tribuna general.", disponible: true },
      { nombre: "Tribuna", precio: "$10.000", descripcion: "Asiento numerado bajo techo.", disponible: true },
      { nombre: "Palco", precio: "$18.000", descripcion: "Acceso a palco y tercer tiempo.", disponible: false },
    ],
  },
  {
    id: "horcones-san-bernardo",
    competencia: "Amistoso",
    fecha: "Sábado 5 de diciembre",
    hora: "18:00",
    sede: "Cancha Horcones",
    local: "Horcones RC",
    visita: "San Bernardo",
    condicion: "Local",
    estado: "proximamente",
    tiers: [
      { nombre: "General", precio: "$5.000", descripcion: "Acceso a tribuna general.", disponible: true },
      { nombre: "Tribuna", precio: "$8.000", descripcion: "Asiento numerado bajo techo.", disponible: true },
    ],
  },
  {
    id: "horcones-seven",
    competencia: "Seven Horcones",
    fecha: "Sábado 12 de diciembre",
    hora: "10:00",
    sede: "Cancha Horcones",
    local: "Seven Horcones",
    visita: "Por confirmar",
    condicion: "Evento",
    estado: "proximamente",
    tiers: [
      { nombre: "General", precio: "$4.000", descripcion: "Acceso a todas las canchas.", disponible: true },
      { nombre: "Familia", precio: "$10.000", descripcion: "Hasta 3 personas.", disponible: true },
    ],
  },
];
