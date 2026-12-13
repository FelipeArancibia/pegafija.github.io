# PegaFija · Prototipo funcional

Prototipo en HTML + CSS + JavaScript puro (sin dependencias ni build) basado en el wireframe de Figma.

## Cómo abrirlo en Visual Studio Code

1. Abre la carpeta `pegafija` en VS Code (`Archivo > Abrir carpeta`).
2. Instala la extensión **Live Server** y haz clic en **Go Live**, o simplemente abre `index.html` en el navegador (funciona también con doble clic).

## Arquitectura (igual a la del wireframe)

```
pegafija/
├─ index.html              # Shell: marco de la app + panel "Mapa de pantallas"
├─ assets/img/             # Logo y fotos de trabajos
├─ css/
│  ├─ tokens.css           # Colores, radios, tipografía (hoja BOTONES de Figma)
│  ├─ base.css             # Reset, marco del teléfono, responsive
│  ├─ components.css       # Botones, campos, tarjetas, chips, OTP, toast, hoja inferior…
│  └─ screens.css          # Estilos propios de cada pantalla
└─ js/
   ├─ data.js              # Datos de ejemplo (técnicos, reseñas, trabajos, montos)
   ├─ icons.js · state.js · components.js · router.js
   ├─ app.js               # Arranque
   └─ screens/
      ├─ inicio.js              # Splash, Bienvenida
      ├─ cliente-registro.js    # Registro cliente (3 pasos + cuenta creada)
      ├─ cliente.js             # Buscador, listado, mapa hiperlocal, perfil, confirmar
      ├─ cliente-servicio.js    # Presupuesto, en camino, en progreso, reseña, pago, distribución
      ├─ tecnico.js             # Registro técnico, perfil, solicitudes, servicio, cobro, resumen
      └─ portafolio.js          # Perfil público, trabajos realizados, detalle de trabajo
```

Cada pantalla se registra con su ruta, su flujo y su pantalla "padre" (`back`), de modo que la flecha
de volver respeta la jerarquía del wireframe.

## Flujos

- **Cliente:** Splash → Bienvenida → Registro (datos, preferencias, verificación, cuenta creada) → Buscador → Técnicos cerca / Mapa hiperlocal → Perfil → Confirmar → Presupuesto → En camino → En progreso → Reseña → Pago → Distribución.
- **Técnico:** Bienvenida → Registro (datos, credencial, credencial activa) → Mi perfil → Solicitud aceptada → Esperando detalles → Detalles → En camino (código) → Comenzando → Confirmar término → Pago recibido → Resumen del mes. Además: Perfil público → Trabajos realizados → Detalle.

En escritorio, el panel izquierdo "Mapa de pantallas" permite saltar a cualquier pantalla. En móvil la app ocupa toda la pantalla.

## Notas

- Hay botones marcados **"Prototipo · simular…"** (llegada del técnico, fin del servicio). Existen porque esos eventos los dispara el otro usuario en la app real.
- Validaciones: RUT chileno, teléfono, términos, código de verificación (6 dígitos) y de llegada (4 dígitos, acepta cualquiera).
- "Iniciar sesión" lleva directo al buscador (el wireframe no incluye pantalla de login).
- "Cerrar sesión" (Buscador del cliente y Mi perfil del técnico, como en el wireframe) limpia el estado y vuelve a Bienvenida.
- La tipografía DM Sans se carga desde Google Fonts; sin internet usa la fuente del sistema.

## Cambios posteriores al testeo de usabilidad (5 participantes)

| Hallazgo | Cambio |
|---|---|
| U01: no se entendía qué hacía el buscador | Rótulo, ejemplo y ayuda; la búsqueda reconoce palabras del problema |
| U02: no se veía dónde registrarse como cliente | Dos botones por rol, con descripción |
| U03: no encontró su perfil | Menú inferior con "Mi perfil" y tarjeta de perfil en el inicio del técnico |
| U04: jerarquía de botones poco clara | Principal relleno, secundario con borde; "Ver perfil" |
| U05: textos pequeños y sin guía | Texto y zonas táctiles más grandes, modo "Texto grande", tutorial de 3 pasos |
| Pago del técnico | El líquido es la cifra principal y los descuentos se restan a la vista |

Archivos nuevos: `css/mejoras.css` y `js/screens/mejoras.js`.
