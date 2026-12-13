/* ==========================================================
   Datos de ejemplo (mock) tomados del wireframe
   ========================================================== */
window.DB = {
  services: [
    { id: "electricidad", label: "Electricidad", icon: "zap",     plural: "Electricistas" },
    { id: "gasfiteria",   label: "Gasfitería",   icon: "droplet", plural: "Gásfiters" },
    { id: "computacion",  label: "Computación",  icon: "laptop",  plural: "Técnicos en computación" },
    { id: "mecanica",     label: "Mecánica",     icon: "car",     plural: "Mecánicos" },
    { id: "carpinteria",  label: "Carpintería",  icon: "hammer",  plural: "Carpinteros" },
    { id: "pintura",      label: "Pintura",      icon: "brush",   plural: "Pintores" },
    { id: "cerrajeria",   label: "Cerrajería",   icon: "key",     plural: "Cerrajeros" },
    { id: "refrigeracion",label: "Refrigeración",icon: "snowflake",plural: "Técnicos en refrigeración" },
  ],

  technicians: [
    /* kmNum se usa para ordenar "Técnicos cerca"; km es el texto que se muestra */
    { id: "franco",    name: "Franco Muñoz Leyton",       service: "electricidad", role: "Electricista", rating: 4.2, jobs: 28, km: "1.2 km", kmNum: 1.2, rate: "$16.000/hr", credential: "Inacap - SEC", comuna: "Curicó", years: 6,
      bio: "Electricista con 6 años de experiencia en instalaciones domiciliarias. Me enfoco en dejar cada circuito seguro, ordenado y probado antes de irme.", specialties: ["Instalaciones", "Luminarias", "Tableros"] },
    { id: "juan",      name: "Juan Díaz Aravena",         service: "gasfiteria",   role: "Gásfiter",     rating: 5.0, jobs: 17, km: "1.7 km", kmNum: 1.7, rate: "$15.000/hr", credential: "Sec - Gasfitería", comuna: "Curicó", years: 4,
      bio: "Gásfiter certificado, especializado en reparación de filtraciones y mantención de redes de agua y gas. Atiendo urgencias en Curicó y alrededores.", specialties: ["Filtraciones", "Calefones", "Redes de gas"] },
    { id: "antonio",   name: "Antonio Concha Illesca",    service: "mecanica",     role: "Mecánico",     rating: 3.1, jobs: 8,  km: "2 km",   kmNum: 2.0, rate: "$ según servicio", credential: "Sin título - independiente", comuna: "Curicó", years: 3,
      bio: "Mecánico independiente con experiencia en mantención básica, frenos y suspensión. Cotizo antes de empezar cada trabajo.", specialties: ["Frenos", "Cambio de aceite", "Suspensión"] },
    { id: "felipe",    name: "Felipe Arancibia Illesca",  service: "electricidad", role: "Electricista", rating: 5.0, jobs: 17, km: "1.7 km", kmNum: 1.7, rate: "$18.000/hr", credential: "Duoc - SEC", comuna: "Curicó", years: 5,
      bio: "Técnico eléctrico con foco en instalaciones nuevas y ampliaciones para hogares y talleres pequeños.", specialties: ["Enchufes y tomas", "Tableros trifásicos", "Ampliaciones"] },
    { id: "valentina", name: "Valentina Mauffray Robles", service: "electricidad", role: "Electricista", rating: 3.1, jobs: 8,  km: "2 km",   kmNum: 2.0, rate: "$14.000/hr", credential: "CFT - SEC", comuna: "Curicó", years: 2,
      bio: "Electricista especializada en iluminación LED y detección de fallas en circuitos domiciliarios.", specialties: ["Iluminación LED", "Cortocircuitos", "Cableado"] },
    { id: "cristobal", name: "Cristóbal Herrera Mena",    service: "electricidad", role: "Electricista", rating: 4.5, jobs: 33, km: "12.4 km", kmNum: 12.4, rate: "$15.000/hr", credential: "SEC - Clase B", comuna: "Teno", years: 8,
      bio: "Electricista autorizado para empalmes y medidores, con experiencia en instalaciones rurales y de parcelas.", specialties: ["Empalmes", "Instalaciones rurales", "Ventiladores"] },
    { id: "camila",    name: "Camila Soto Vergara",       service: "gasfiteria",   role: "Gásfiter",     rating: 4.7, jobs: 34, km: "0.8 km", kmNum: 0.8, rate: "$14.000/hr", credential: "SEC - Gasfitería clase 3", comuna: "Curicó", years: 7,
      bio: "Gásfiter con atención rápida en filtraciones y cambio de grifería. Trabajo ordenado y sin dejar el baño hecho un desastre.", specialties: ["Grifería", "Redes de agua", "Destapes"] },
    { id: "matias",    name: "Matías Órdenes Pavez",      service: "computacion",  role: "Técnico en computación", rating: 4.8, jobs: 52, km: "1.4 km", kmNum: 1.4, rate: "$12.000/hr", credential: "Inacap - Informática", comuna: "Curicó", years: 5,
      bio: "Técnico en informática: formateo, optimización y armado de equipos. Explico cada paso con calma y sin tecnicismos.", specialties: ["Formateo", "Armado de PC", "Virus y limpieza"] },
    { id: "javiera",   name: "Javiera Poblete Cáceres",   service: "computacion",  role: "Soporte técnico TI", rating: 4.4, jobs: 21, km: "2.3 km", kmNum: 2.3, rate: "$10.000/hr", credential: "CFT - Soporte TI", comuna: "Curicó", years: 4,
      bio: "Soporte TI para hogares y pequeños negocios: redes WiFi, impresoras y recuperación de datos.", specialties: ["Redes WiFi", "Recuperación de datos", "Impresoras"] },
    { id: "rodrigo",   name: "Rodrigo Fuentes Maldonado", service: "mecanica",     role: "Mecánico automotriz", rating: 4.6, jobs: 41, km: "2.8 km", kmNum: 2.8, rate: "$20.000/hr", credential: "Duoc - Mecánica automotriz", comuna: "Curicó", years: 10,
      bio: "Mecánico automotriz con taller propio: mantenciones por kilometraje, neumáticos y diagnóstico con scanner.", specialties: ["Mantención por km", "Neumáticos y balanceo", "Diagnóstico scanner"] },
    { id: "sofia",     name: "Sofía Riquelme Tapia",      service: "carpinteria",  role: "Carpintera",   rating: 4.9, jobs: 26, km: "1.9 km", kmNum: 1.9, rate: "$17.000/hr", credential: "Inacap - Carpintería", comuna: "Curicó", years: 8,
      bio: "Carpintera de muebles a medida: closets, cocinas y estantes. Trabajo con madera maciza y melamina.", specialties: ["Closets", "Muebles de cocina", "Estantes"] },
    { id: "bastian",   name: "Bastián Cornejo Lagos",     service: "carpinteria",  role: "Carpintero",   rating: 4.3, jobs: 19, km: "18 km",  kmNum: 18,  rate: "$15.000/hr", credential: "Historial de trabajos verificado", comuna: "Molina", years: 12,
      bio: "Carpintero de obra y terminaciones: puertas, mesas y terrazas de madera.", specialties: ["Puertas", "Mesas", "Terrazas"] },
    { id: "pablo",     name: "Pablo Navarrete Ibarra",    service: "pintura",      role: "Pintor",       rating: 4.5, jobs: 37, km: "2.1 km", kmNum: 2.1, rate: "$13.000/hr", credential: "Historial de trabajos verificado", comuna: "Curicó", years: 9,
      bio: "Pintor de interiores y fachadas. Protejo muebles y pisos, y entrego las paredes parejas y sin manchas.", specialties: ["Interiores", "Fachadas", "Empaste"] },
    { id: "daniela",   name: "Daniela Lizama Rojas",      service: "pintura",      role: "Pintora",      rating: 4.8, jobs: 23, km: "3 km",   kmNum: 3.0, rate: "$14.000/hr", credential: "Duoc - Terminaciones de obra", comuna: "Curicó", years: 6,
      bio: "Pintora con ojo para el color: dormitorios, terrazas y barnizados. Te ayudo a elegir la paleta.", specialties: ["Asesoría de color", "Barnizado", "Dormitorios"] },
    { id: "ignacio",   name: "Ignacio Zúñiga Carrasco",   service: "cerrajeria",   role: "Cerrajero",    rating: 4.7, jobs: 45, km: "1.1 km", kmNum: 1.1, rate: "$ según servicio", credential: "Sence - Cerrajería", comuna: "Curicó", years: 11,
      bio: "Cerrajero con atención de urgencia: aperturas sin dañar la puerta, cambio de chapas y copias de llaves.", specialties: ["Aperturas", "Cambio de chapas", "Copias de llaves"] },
    { id: "fernanda",  name: "Fernanda Orellana Pino",    service: "refrigeracion",role: "Técnica en refrigeración", rating: 4.6, jobs: 30, km: "2.6 km", kmNum: 2.6, rate: "$19.000/hr", credential: "Inacap - Refrigeración y climatización", comuna: "Curicó", years: 7,
      bio: "Técnica en refrigeración y climatización: instalación de split, mantención y carga de gas.", specialties: ["Instalación de split", "Mantención", "Refrigeración comercial"] },
  ],

  /* Datos de ejemplo de las cuentas del prototipo (se usan si no se registró nadie) */
  demoUser: { name: "Ana Robles Diaz", rut: "17.482.906-3", phone: "+56 9 5551 0142", comuna: "Curicó" },
  demoTech: { rut: "15.304.718-9", phone: "+56 9 4821 7730" },

  /* Trabajos de referencia: cada uno pertenece a un técnico (campo `tech`).
     Las fotos de Franco son reales; el resto son ilustraciones de ejemplo (assets/img/trabajo-<id>.svg). */
  jobs: [
    {
      id: "cableado", tech: "franco", title: "Renovación de cableado", category: "Instalación eléctrica", status: "Finalizado",
      img: "assets/img/trabajo-cableado.jpg",
      about: "Renovación del cableado de un sector de la vivienda y revisión de conexiones para mejorar la seguridad de la instalación.",
      tasks: ["Revisión del circuito existente", "Recambio de cables y conexiones", "Prueba de funcionamiento"],
    },
    {
      id: "luminarias", tech: "franco", title: "Instalación de luminarias", category: "Iluminación interior", status: "Finalizado",
      img: "assets/img/trabajo-luminarias.jpg",
      about: "Instalación de focos de techo y una lámpara colgante para mejorar la iluminación de los espacios interiores de la vivienda.",
      tasks: ["Definición de puntos de luz", "Montaje de focos y lámpara", "Revisión de encendido y conexiones"],
    },
    {
      id: "tablero", tech: "franco", title: "Renovación de tablero", category: "Seguridad eléctrica", status: "Finalizado",
      img: "assets/img/trabajo-tablero.jpg",
      about: "Renovación del tablero de distribución de la vivienda, con protecciones organizadas y revisión de los circuitos eléctricos.",
      tasks: ["Revisión de las protecciones", "Organización de los circuitos", "Comprobación del tablero"],
    },
    { id: "felipe-enchufes", tech: "felipe", title: "Instalación de enchufes y tomacorrientes", category: "Instalación eléctrica", status: "Finalizado", img: "assets/img/trabajo-felipe-enchufes.svg",
      about: "Instalación de nuevos enchufes en living y dormitorio, con canalización embutida y conexión a tierra.",
      tasks: ["Trazado y canalización de los puntos", "Instalación de tomacorrientes con tierra", "Prueba de carga y funcionamiento"] },
    { id: "felipe-trifasico", tech: "felipe", title: "Tablero trifásico para taller", category: "Seguridad eléctrica", status: "Finalizado", img: "assets/img/trabajo-felipe-trifasico.svg",
      about: "Montaje de un tablero trifásico con protecciones diferenciales para un pequeño taller de carpintería.",
      tasks: ["Cálculo de la carga del taller", "Montaje de protecciones y diferencial", "Rotulado de circuitos y pruebas"] },
    { id: "valentina-led", tech: "valentina", title: "Iluminación LED exterior", category: "Iluminación exterior", status: "Finalizado", img: "assets/img/trabajo-valentina-led.svg",
      about: "Cambio de luminarias antiguas por focos LED en patio y acceso, con sensor de movimiento.",
      tasks: ["Retiro de las luminarias antiguas", "Instalación de focos LED y sensor", "Prueba de encendido nocturno"] },
    { id: "valentina-cortocircuito", tech: "valentina", title: "Reparación de cortocircuito en cocina", category: "Detección de fallas", status: "Finalizado", img: "assets/img/trabajo-valentina-cortocircuito.svg",
      about: "Ubicación y reparación de una falla que botaba el automático al usar el horno y el microondas.",
      tasks: ["Medición y diagnóstico del circuito", "Reemplazo del tramo dañado", "Verificación con carga real"] },
    { id: "cristobal-empalme", tech: "cristobal", title: "Cambio de empalme y medidor", category: "Empalme eléctrico", status: "Finalizado", img: "assets/img/trabajo-cristobal-empalme.svg",
      about: "Renovación del empalme de una parcela, con nuevo medidor y protección general según norma.",
      tasks: ["Retiro del empalme antiguo", "Instalación de medidor y protección general", "Revisión y puesta en servicio"] },
    { id: "cristobal-ventilador", tech: "cristobal", title: "Instalación de ventilador de techo", category: "Iluminación interior", status: "Finalizado", img: "assets/img/trabajo-cristobal-ventilador.svg",
      about: "Instalación de un ventilador de techo con luz en el dormitorio principal, reforzando el punto de anclaje.",
      tasks: ["Refuerzo del punto de anclaje", "Montaje y conexión del ventilador", "Prueba de velocidades y luz"] },
    { id: "juan-filtracion", tech: "juan", title: "Reparación de filtración en cañería", category: "Reparación de cañerías", status: "Finalizado", img: "assets/img/trabajo-juan-filtracion.svg",
      about: "Detección y reparación de una filtración bajo el piso de la cocina, sin romper más de lo necesario.",
      tasks: ["Detección del punto de fuga", "Reemplazo del tramo dañado", "Prueba de presión"] },
    { id: "juan-calefon", tech: "juan", title: "Instalación de calefón", category: "Instalación de gas", status: "Finalizado", img: "assets/img/trabajo-juan-calefon.svg",
      about: "Instalación de un calefón con ducto de ventilación y conexiones nuevas de agua y gas.",
      tasks: ["Montaje y nivelación del equipo", "Conexión de agua y gas con sellado", "Prueba de fugas y encendido"] },
    { id: "camila-griferia", tech: "camila", title: "Cambio de grifería de baño", category: "Grifería y sanitarios", status: "Finalizado", img: "assets/img/trabajo-camila-griferia.svg",
      about: "Reemplazo de la grifería del lavamanos y la ducha, con llaves de paso nuevas.",
      tasks: ["Retiro de la grifería antigua", "Instalación de grifería y llaves de paso", "Revisión de goteos"] },
    { id: "camila-agua", tech: "camila", title: "Red de agua para una pieza nueva", category: "Instalación sanitaria", status: "Finalizado", img: "assets/img/trabajo-camila-agua.svg",
      about: "Instalación de una red de agua fría y caliente para una ampliación en el segundo piso.",
      tasks: ["Trazado de las líneas de agua", "Instalación de cañerías de cobre", "Prueba de presión y aislación"] },
    { id: "matias-formateo", tech: "matias", title: "Formateo y optimización de notebook", category: "Soporte técnico", status: "Finalizado", img: "assets/img/trabajo-matias-formateo.svg",
      about: "Formateo completo, instalación de programas y limpieza de un notebook que iba muy lento.",
      tasks: ["Respaldo de archivos", "Instalación del sistema y programas", "Limpieza y optimización"] },
    { id: "matias-pc", tech: "matias", title: "Armado de PC de oficina", category: "Armado de equipos", status: "Finalizado", img: "assets/img/trabajo-matias-pc.svg",
      about: "Armado de un computador para trabajo de oficina, con disco SSD y memoria ampliable.",
      tasks: ["Selección de componentes", "Armado y orden de cables", "Pruebas de rendimiento"] },
    { id: "javiera-wifi", tech: "javiera", title: "Red WiFi para local comercial", category: "Redes", status: "Finalizado", img: "assets/img/trabajo-javiera-wifi.svg",
      about: "Instalación de una red WiFi con dos puntos de acceso para cubrir un local de dos ambientes.",
      tasks: ["Medición de cobertura", "Instalación y configuración de equipos", "Prueba de velocidad en cada sector"] },
    { id: "javiera-datos", tech: "javiera", title: "Recuperación de datos de disco", category: "Recuperación de datos", status: "Finalizado", img: "assets/img/trabajo-javiera-datos.svg",
      about: "Recuperación de fotos y documentos desde un disco externo que el computador no reconocía.",
      tasks: ["Diagnóstico del disco", "Extracción de los archivos", "Entrega y respaldo en otro disco"] },
    { id: "antonio-aceite", tech: "antonio", title: "Cambio de aceite y filtros", category: "Mantención básica", status: "Finalizado", img: "assets/img/trabajo-antonio-aceite.svg",
      about: "Mantención básica de un auto de uso diario: aceite, filtro de aceite y filtro de aire.",
      tasks: ["Cambio de aceite y filtro", "Cambio de filtro de aire", "Revisión de niveles"] },
    { id: "antonio-frenos", tech: "antonio", title: "Revisión y cambio de frenos", category: "Frenos", status: "Finalizado", img: "assets/img/trabajo-antonio-frenos.svg",
      about: "Cambio de pastillas delanteras y revisión del sistema de frenos de un auto familiar.",
      tasks: ["Inspección de discos y pastillas", "Cambio de pastillas", "Prueba en ruta"] },
    { id: "rodrigo-mantencion", tech: "rodrigo", title: "Mantención de 30.000 km", category: "Mantención por kilometraje", status: "Finalizado", img: "assets/img/trabajo-rodrigo-mantencion.svg",
      about: "Mantención completa según la pauta del fabricante, con revisión de suspensión y frenos.",
      tasks: ["Cambio de aceite y filtros", "Revisión de frenos y suspensión", "Informe del estado del vehículo"] },
    { id: "rodrigo-neumaticos", tech: "rodrigo", title: "Cambio de neumáticos y balanceo", category: "Neumáticos", status: "Finalizado", img: "assets/img/trabajo-rodrigo-neumaticos.svg",
      about: "Cambio de cuatro neumáticos con alineación y balanceo para mejorar el desgaste.",
      tasks: ["Montaje de neumáticos nuevos", "Balanceo de las cuatro ruedas", "Alineación y prueba"] },
    { id: "sofia-closet", tech: "sofia", title: "Closet a medida", category: "Muebles a medida", status: "Finalizado", img: "assets/img/trabajo-sofia-closet.svg",
      about: "Closet de piso a techo en melamina con cajones y barra, adaptado al espacio del dormitorio.",
      tasks: ["Medición y diseño del mueble", "Corte y armado en melamina", "Instalación y ajuste de puertas"] },
    { id: "sofia-cocina", tech: "sofia", title: "Muebles de cocina", category: "Cocinas", status: "Finalizado", img: "assets/img/trabajo-sofia-cocina.svg",
      about: "Fabricación e instalación de muebles altos y bajos para una cocina pequeña.",
      tasks: ["Diseño según el espacio", "Fabricación de los módulos", "Instalación y nivelación"] },
    { id: "bastian-mesa", tech: "bastian", title: "Mesa de comedor de roble", category: "Muebles de madera", status: "Finalizado", img: "assets/img/trabajo-bastian-mesa.svg",
      about: "Mesa de comedor para seis personas en roble macizo, con terminación al óleo.",
      tasks: ["Selección y corte de la madera", "Ensamble y lijado", "Terminación con óleo"] },
    { id: "bastian-puerta", tech: "bastian", title: "Puerta de entrada de madera", category: "Puertas y marcos", status: "Finalizado", img: "assets/img/trabajo-bastian-puerta.svg",
      about: "Fabricación e instalación de una puerta de entrada en madera, con marco y cerradura nueva.",
      tasks: ["Medición del vano", "Fabricación de puerta y marco", "Instalación y ajuste"] },
    { id: "pablo-interior", tech: "pablo", title: "Pintura interior de departamento", category: "Pintura interior", status: "Finalizado", img: "assets/img/trabajo-pablo-interior.svg",
      about: "Pintura completa de un departamento de dos dormitorios, con empaste previo y dos manos de pintura.",
      tasks: ["Protección de pisos y muebles", "Empaste y lijado de paredes", "Dos manos de pintura"] },
    { id: "pablo-fachada", tech: "pablo", title: "Pintura de fachada", category: "Pintura exterior", status: "Finalizado", img: "assets/img/trabajo-pablo-fachada.svg",
      about: "Renovación de la fachada de una casa de dos pisos con pintura para exterior.",
      tasks: ["Lavado y reparación de grietas", "Aplicación de sellador", "Dos manos de pintura exterior"] },
    { id: "daniela-infantil", tech: "daniela", title: "Dormitorio infantil", category: "Pintura decorativa", status: "Finalizado", img: "assets/img/trabajo-daniela-infantil.svg",
      about: "Pintura de un dormitorio infantil con colores suaves y una franja decorativa.",
      tasks: ["Elección de la paleta de colores", "Pintura de paredes y franja", "Retoques y limpieza final"] },
    { id: "daniela-terraza", tech: "daniela", title: "Barnizado de terraza", category: "Barnizado", status: "Finalizado", img: "assets/img/trabajo-daniela-terraza.svg",
      about: "Lijado y barnizado de una terraza de madera para protegerla del sol y la lluvia.",
      tasks: ["Lijado de la madera", "Aplicación de impregnante", "Dos manos de barniz"] },
    { id: "ignacio-cerradura", tech: "ignacio", title: "Cambio de cerradura de seguridad", category: "Cerraduras", status: "Finalizado", img: "assets/img/trabajo-ignacio-cerradura.svg",
      about: "Instalación de una cerradura de seguridad multipunto en la puerta principal de una casa.",
      tasks: ["Retiro de la cerradura antigua", "Instalación de la nueva chapa", "Entrega de llaves y prueba"] },
    { id: "ignacio-copias", tech: "ignacio", title: "Apertura de emergencia y copias", category: "Aperturas", status: "Finalizado", img: "assets/img/trabajo-ignacio-copias.svg",
      about: "Apertura de una puerta bloqueada sin dañar la chapa y duplicado de llaves para toda la familia.",
      tasks: ["Apertura sin daños", "Revisión de la chapa", "Copia de llaves"] },
    { id: "fernanda-split", tech: "fernanda", title: "Instalación de split", category: "Climatización", status: "Finalizado", img: "assets/img/trabajo-fernanda-split.svg",
      about: "Instalación de un equipo split de 12.000 BTU en dormitorio, con tubería de cobre y soporte exterior.",
      tasks: ["Montaje de unidad interior y exterior", "Conexión de cobre y vacío del sistema", "Prueba de enfriamiento"] },
    { id: "fernanda-refrigerador", tech: "fernanda", title: "Mantención de refrigerador comercial", category: "Refrigeración comercial", status: "Finalizado", img: "assets/img/trabajo-fernanda-refrigerador.svg",
      about: "Limpieza, revisión y carga de gas de un refrigerador de minimarket que no enfriaba bien.",
      tasks: ["Diagnóstico del equipo", "Limpieza del condensador", "Carga de gas y prueba"] },
  ],

  requests: [
    { text: "“Tengo un problema con el sistema eléctrico de mi segundo piso” – Ana R.", rating: 4, label: "4.2 - Buen cliente" },
    { text: "“Necesito instalar dos lámparas en el comedor” – Jorge T.", rating: 5, label: "4.8 - Buen cliente" },
    { text: "“El automático del tablero salta al usar el horno” – Marcela P.", rating: 4, label: "4.4 - Buen cliente" },
  ],

  clientProblem:
    "Hace días que la electricidad de mi segundo piso está teniendo problemas de cortes de energía. El sistema del cableado de mi casa esta dividido en dos, uno para el segundo piso y otro para el primer piso, y el que está fallando es solo el segundo piso. Además, nunca e cambiando el cableado que venía por defecto en mi casa.",

  quote: [
    { label: "Mano de obra", amount: 35000 },
    { label: "Materiales", amount: 12500 },
    { label: "Desplazamiento", amount: 2000 },
  ],

  split: { net: 42570, afp: 2970, fonasa: 1980, fee: 1980 },
};

/* Formato de pesos chilenos: 49500 -> $49.500 */
window.money = (n) => "$" + Math.round(n).toLocaleString("es-CL");
window.techById = (id) => DB.technicians.find((t) => t.id === id) || DB.technicians[0];
window.firstName = (full) => String(full || "").trim().split(/\s+/)[0] || "";
window.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ----------------------------------------------------------
   Reseñas por técnico (generadas con textos de ejemplo por rubro)
   ---------------------------------------------------------- */
(function () {
  const POOLS = {
    electricidad: ["Llegó puntual, dejó todo limpio. Muy profesional.", "Encontró la falla rápido y explicó qué había que cambiar.", "Dejó los circuitos ordenados y rotulados. Quedé tranquilo.", "Precio justo y trabajo prolijo, lo recomiendo.", "Hizo bien el trabajo, aunque se demoró más de lo acordado.", "Cumplió, pero faltó avisar cuando iba en camino."],
    gasfiteria: ["Solucionó la filtración el mismo día. Muy amable.", "Trabajo limpio, sin dejar mojado todo el piso.", "Me explicó la causa del problema y cómo evitarlo.", "Muy buen servicio, volvería a contratarlo.", "Quedó funcionando, pero tuvo que volver a ajustar una unión.", "Buen resultado, aunque llegó más tarde de lo prometido."],
    computacion: ["Mi notebook quedó como nuevo, mucho más rápido.", "Explicó todo con paciencia, sin tecnicismos.", "Recuperó mis archivos y me dejó un respaldo. Excelente.", "Rápido, ordenado y a buen precio.", "Resolvió el problema, aunque tardó un par de horas más.", "Buen trabajo, pero faltó dejar por escrito lo que cambió."],
    mecanica: ["Diagnóstico honesto, sin cobrar cosas de más.", "Me mostró las piezas cambiadas. Muy transparente.", "El auto quedó andando perfecto, trabajo prolijo.", "Puntual y con buen trato, lo recomiendo.", "Hizo el trabajo, pero el presupuesto subió a último momento.", "Quedó bien, aunque demoró más de un día."],
    carpinteria: ["El mueble quedó justo a la medida, terminación impecable.", "Muy prolijo con los cortes y las terminaciones.", "Cumplió el plazo y dejó todo limpio.", "Excelente trabajo en madera, se nota la experiencia.", "Quedó bonito, aunque se atrasó unos días.", "Buen resultado final, pero faltó avisar por los materiales."],
    pintura: ["Pintura pareja, sin manchas, y protegió los muebles.", "Terminaciones muy prolijas en esquinas y cielos.", "Rápido y ordenado, quedó todo limpio.", "Me ayudó a elegir los colores. Quedó precioso.", "Buen trabajo, aunque necesitó una segunda mano en una pared.", "Quedó bien, pero demoró más de lo estimado."],
    cerrajeria: ["Llegó en 20 minutos y abrió sin dañar la puerta.", "Cambió la cerradura y me dejó copias de las llaves.", "Atención rápida, incluso fuera de horario.", "Honesto con el precio y muy profesional.", "Resolvió el problema, aunque cobró recargo por la hora.", "Buen servicio, pero tardó en llegar."],
    refrigeracion: ["Dejó el equipo funcionando perfecto, ahora enfría de verdad.", "Instalación ordenada, sin ensuciar ni dañar la pared.", "Explicó cada paso de la mantención. Muy confiable.", "Puntual y con muy buen trato.", "Quedó funcionando, aunque tuvo que volver a revisar el gas.", "Buen trabajo, pero la visita se atrasó."],
  };
  const AUTHORS = ["Ana R.", "Marcela P.", "Jorge T.", "Carolina V.", "Luis M.", "Patricia S.", "Andrés C.", "Rosa F.", "Camilo H.", "Daniela O."];

  DB.technicians.forEach((t, idx) => {
    const pool = POOLS[t.service], n = t.id === "franco" ? 4 : 3, base = Math.round(t.rating), mixed = t.rating < 4;
    t.reviews = Array.from({ length: n }, (_, i) => {
      const isMixed = mixed && i === 0;
      return {
        text: pool[isMixed ? 4 + (idx % 2) : (idx + i) % 4],
        author: AUTHORS[(idx * 3 + i) % AUTHORS.length],
        rating: isMixed ? 3 : i % 2 ? Math.min(5, base + 1) : base,
      };
    });
  });

  /* "Técnicos cerca": todos, del más cercano al más lejano */
  DB.nearbyOrder = DB.technicians.slice().sort((a, b) => a.kmNum - b.kmNum).map((t) => t.id);
})();

/* Trabajos de referencia de un técnico */
window.jobsOf = (techId) => DB.jobs.filter((j) => j.tech === techId);

/* El técnico "logueado" del prototipo es Franco; lo que edite en su perfil (State.tech) se superpone */
window.selfTech = () => {
  const b = techById("franco"), s = (window.State && State.tech) || {};
  return Object.assign({}, b, { name: s.name || b.name, comuna: s.comuna || b.comuna, rate: s.rate || b.rate, bio: s.bio || b.bio });
};

/* Ubicación ficticia de cada técnico en el mapa hiperlocal: a `km` del centro de Curicó, en dirección `rumbo` (grados) */
window.MAP_CENTER = [-34.9856, -71.2394];
(function () {
  const RUMBO = { franco: 40, juan: 120, antonio: 200, felipe: 300, valentina: 75, cristobal: 15, camila: 250, matias: 160,
    javiera: 330, rodrigo: 95, sofia: 215, bastian: 190, pablo: 20, daniela: 275, ignacio: 60, fernanda: 140 };
  const [lat0, lng0] = MAP_CENTER;
  DB.technicians.forEach((t) => {
    const a = (RUMBO[t.id] || 0) * Math.PI / 180;
    t.lat = lat0 + (t.kmNum * Math.cos(a)) / 111;
    t.lng = lng0 + (t.kmNum * Math.sin(a)) / (111 * Math.cos(lat0 * Math.PI / 180));
  });
})();
