# Sistema de diseño CREANGEL: marca, tipografía, color y espaciado

**Fuente:** sitio original `https://creangel.com` (redirige a `https://portal.creangel.com`; WordPress, tema Fildisi 2.1.2 + WPBakery).
**Extraído:** 17-12-2026. Estilos calculados de las 23 páginas publicadas (no entradas de blog ni otros tipos de contenido) a 1440, 768 y 390 px, más el CSS del tema.
**Alcance:** logos, fuentes, tamaños, pesos, colores de texto, anchos y separaciones. El diseño (layout, componentes) se definirá después.

**Regla:** la nueva versión conserva estos valores tal cual. El portal de este repositorio usa hoy Segoe UI/Arial y **no** coincide.

## 1. Logos

Archivos en `public/multimedia/imagenes/`, con el prefijo `act-NNNN-` delante de cada nombre (por ejemplo, `act-0002-logoweb-01.png`).

| Archivo | Tamaño real | Uso en el original | Tamaño mostrado |
|---|---|---|---|
| `logo-creangel-blanco-01-01.png` | 312×66 | Encabezado sobre fondo oscuro o de color | 189×40 |
| `logoweb-01.png` | 272×67 | Encabezado sobre fondo claro | 162×40 |
| `logo-silueta-fav-01.png` | 85×67 | Isotipo: encabezado fijo al hacer scroll | 51×40 |
| `cropped-logo-silueta-fav-01-192x192.png` | 192×192 | Favicon / icono de app | — |
| `logosifind-01` a `05.png` | 243×76 | Clientes: Banco de Bogotá (01), Gobierno en Línea (02), DAFP (03), ICBF (04), SIC (05) | 160×50 |
| `logosifind-07` a `11.png` | 243×76 | Logos de casos de éxito | 210×66 |

El encabezado mide 100 px de alto. Solo hay versiones PNG; para pantallas de alta densidad conviene pedir el vector.

**Colores del logo:** amarillo `#ffd418`, azul `#0c419a` (logotipo) y `#155ca6` (isotipo), más el rojo del punto central.

## 2. Familias tipográficas

Se cargan desde Google Fonts, con **exactamente** estos pesos:

| Familia | Pesos cargados | Para qué se usa |
|---|---|---|
| Open Sans | 300, 400 | Texto base, H1 de contenido, menú |
| Montserrat | 600 | H2 |
| Nunito | 200 | H3 y texto líder |
| Poppins | 300, 400, 500, 600, 700 | H4, título de página, botones, etiquetas, títulos del pie |
| Roboto | 300, 400 | H5, H6 |
| Hind | 300, 400 | Descripción bajo el título de página, citas, pie |
| Hind Siliguri | 400 | Declarada por el tema (eventos); sin uso visible |

```
https://fonts.googleapis.com/css?family=Open+Sans:400,300|Hind:300,400|Poppins:700,600,500,400,300|Montserrat:600|Nunito:200|Roboto:300,400|Hind+Siliguri:400
```

**Negritas sintéticas.** El original muestra Open Sans 600/700, Nunito 600/700/800, Montserrat 700/800 y Roboto 700, pero no carga esos pesos: el navegador los simula. Para que se vea idéntico hay que cargar solo la lista anterior. Cargar los pesos reales cambia el dibujo y el ancho de las letras.

## 3. Escala tipográfica

Valores `tamaño / interlineado` en px. Estilo normal y sin transformación salvo que se indique.

| Estilo | Familia y peso | Tracking | >1200 | 960–1200 | 768–959 | ≤767 |
|---|---|---|---|---|---|---|
| H1 | Open Sans 300 | 0 | 48 / 54 | 43 / 1.13em | 38 / 1.13em | 34 / 1.13em |
| H1 portada (120 %) | Open Sans 300 | 0 | 57.6 / 69.12 | 38 (regla del tema) | 39.6 / 47.52 (medido a 768) | 34.8 / 41.76 (medido a 390) |
| H2 | Montserrat 600 | −2px | 44 / 64 | 40 / 1.45em | 35 / 1.45em | 31 / 1.45em |
| H3 | Nunito 200 | 0 | 36 / 38 | 32 / 1.06em | 29 / 1.06em | 25 / 1.06em |
| H4 | Poppins 600 | −1px | 30 / 48 | 27 / 1.6em | 24 / 1.6em | 21 / 1.6em |
| H5 | Roboto 300 | 0 | 24 / 30 | 22 / 1.25em | 19 / 1.25em | 17 / 1.25em |
| H6 | Roboto 400 | 0 | 18 / 24–25.2 | 18 | 18 | 18 |
| Título de página (banner) | Poppins 500 | −2px | 48 / 64 | 43 / 1.33em | | 29 / 38.6 (medido a 390) |
| Descripción de banner | Hind 400 | 0 | 24 / 36 | 22 / 1.5em | | |
| Texto líder / cita | Hind 300 | 0 | 20 / 36 | 18 / 1.8em | 16 / 1.8em | 16 / 1.8em |
| **Párrafo (base)** | Open Sans 400 | 0 | **16 / 26** | igual | igual | igual |
| Lista | Open Sans 400 | 0 | 16 / 30 | igual | igual | igual |
| Subtítulo en mayúsculas | Poppins 300, uppercase | 2px | 16 / 24 | 14 / 1.5em | 13 / 1.5em | 13 / 1.5em |
| Texto pequeño | Poppins 400, uppercase | 1px | 10 / 10 | igual | igual | igual |
| Enlace destacado | Poppins 600, uppercase | 0 | 12 / 16.8 | igual | igual | igual |
| Botón grande | Poppins 600, uppercase | 0 | 14 / 19.6 | igual | igual | igual |
| Menú principal | Open Sans 400, capitalize | 0 | 14 / 100 | | | |
| Submenú | Open Sans 400 | 0 | 13 | | | |
| Pie: título de columna | Poppins 600, capitalize | 0 | 14 / 32 | igual | igual | igual |
| Pie: texto | Hind 400 | 0 | 14 / 28 | igual | igual | igual |
| Pie: enlaces | Hind 400 | 0 | 14 / 30 | igual | igual | igual |
| Pie: derechos | Open Sans 400 | 0 | 12 / 24 | igual | igual | igual |

`capitalize` en el menú pone mayúscula a cada palabra («Casos De Éxito»).

## 4. Color del texto

| Token | Valor | Cuándo se usa |
|---|---|---|
| `text` | `#2b2b2b` | Párrafos, listas, contenido general |
| `heading` | `#000000` | Títulos por defecto y enlaces |
| `heading-navy` | `#000080` | Variante destacada de H3 (700 y 200), H4 y H5; palabras clave en negrita |
| `heading-soft` | `#2c2c2c` | Títulos de los bloques personalizados |
| `muted` | `#6f6f6f` | Texto secundario en tarjetas y beneficios |
| `link-hover` | `#00bbff` | Hover de enlaces |
| `on-dark` | `#ffffff` | Texto sobre banners, fondos azules y botones |
| `on-dark-soft` | `#e6e6e6` | «Bienvenidos» de la portada |
| `menu-on-dark` | `#ffffff` al 70 % | Menú sobre banner (activo: `#ffffff`) |
| `menu-on-light` | `#222222` | Menú sobre fondo claro |
| `footer-title` / `footer-text` / `footer-legal` | `#f9f9f9` / `#f7f7f7` / `#808080` | Pie |

**Paleta del tema:** primary-1 `#01038e` (botones), primary-2 `#00bedb`, primary-3 `#f9cc00`, primary-4 `#506deb` (banner), primary-5 `#213084`, primary-6 `#db5111`.

**Fondos:** blanco; gris `#ededed` / `#efefef` / `#eaeaea`; azul `#1b43aa`; banner `#506deb`; degradado de portada `135deg, #424242 → #c9c9c9`; degradado de contacto `90deg, #000299 → #506fed`; barra legal del pie `#111111`.

## 5. Cuándo se usa cada estilo

| Situación | Estilo |
|---|---|
| Portada: frase principal | H1 portada, blanco, ancho ≈575 px (columna izquierda) |
| Portada: «Bienvenidos» | H3 Nunito 200 36/38, `#e6e6e6` |
| Título de cada página interior | Título de banner, blanco (negro en «Nosotros») |
| Título de sección grande | H2 Montserrat 600 44, negro |
| Pregunta o encabezado de bloque («Qué es IFindIT®?») | H3 Nunito 700 36, `#000080` |
| Frase destacada larga | H3 Nunito 200 36, negro o `#000080` |
| Afirmación de sección | H4 Poppins 600 30 (700 en «Sector Gobierno Nuestro Aliado») |
| Nombre de producto | H5 Roboto 700 24, `#000080` o negro |
| Párrafo introductorio o resumen | H5 Roboto 300 24, negro, `#000080` o `#333399` |
| Cuerpo | Párrafo 16/26 `#2b2b2b` |
| Llamado a la acción | Botón: Poppins 600 14 blanco, fondo `#01038e`, padding 17.5×35, radio 50 px |

## 6. Anchos

| Elemento | Ancho (escritorio) |
|---|---|
| Contenedor | 1170 px (texto útil 1170; con dos columnas, padding de 10 px) |
| Una columna centrada (títulos, H3 destacados) | 955–1170 px |
| Texto junto a barra o imagen | 770 px |
| Bloques personalizados de texto | 808–1040 px |
| Columna 60 / 40 | 690 px |
| Dos columnas | 555–570 px |
| Tres columnas | 350–355 px |
| Columna de pie / tarjeta pequeña | 255–295 px |
| Título de banner | hasta 680 px |

En móvil (390 px) el texto ocupa 351 px (≈20 px de margen por lado).

## 7. Separación entre títulos, subtítulos y párrafos

| Entre | Separación | Notas |
|---|---|---|
| Párrafo → párrafo | **30 px** | `margin-bottom: 30px`; el último del bloque, 0 |
| Párrafo → botón | 30 px | |
| H1 → descripción o siguiente | 18 px | |
| H2 → contenido | 18 px | |
| H3 → párrafo | 15 px (también 10) | `margin-bottom` 15 o 0 |
| H4 → contenido | 15 px | |
| H5 → párrafo | 10 px | |
| Ítems de lista | 0 px | El aire lo da el interlineado de 30 |
| Entre secciones | `padding-top: 50px` | |

## 8. Bloques con estilo propio

`/ifindit/`, `/autodiagnostico/` y `/dpersonales/` incluyen HTML personalizado que se aparta del tema. También se ve en algún elemento de `/contacto/`.

| Elemento | Estilo |
|---|---|
| Título de la página IFindIT | Open Sans 800 68/54, −1px, `#2c2c2c` |
| Título de sección («Una plataforma, tres capacidades») | Montserrat 800 32/64, −2px, `#2c2c2c`, centrado, raya verde debajo, 40 px inferior |
| Cierre («¿Listo para transformar…?») | Montserrat 600 30/64, −2px |
| H2 de formulario | Montserrat 600 22/28.6, −2px, `#1373c4`, margen 44 / 12 |
| Antetítulo | Open Sans 600 12/19.2, +1.44px, uppercase, `#1373c4` |
| H1 de autodiagnóstico | Open Sans 300 44/50.6 |
| Sector («SECTOR GOBIERNO») | Nunito 200 20/38, +0.3px, `#5aa832` |
| Texto de tarjeta | Open Sans 400 14.5/24.65, `#6f6f6f` |
| Enlaces | `#1373c4` |
| Fondos | `#f7f8fa`, `#f5f8f2` |

