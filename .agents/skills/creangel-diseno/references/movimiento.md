# Movimiento y validación

Estos son valores iniciales propuestos para CREANGEL. Las capturas de la galería documentan los comportamientos de referencia. No se midió una transición global entre URLs. Mantén la navegación normal, los enlaces profundos, el historial y la restauración del scroll.

## Secuencia de una página

| Momento | Qué hace el usuario | Qué cambia | Qué se mantiene |
|---|---|---|---|
| Apertura | Entra o recarga | La imagen puede asentarse de escala 1.025 a 1 durante 600 ms dentro de su marco | H1, navegación y acción visibles desde el primer render |
| Apertura → prueba | Baja con rueda, dedo o teclado | El borde del banner sale naturalmente. La cifra ya tiene su valor final. Si hay foto, puede aparecer una vez | Eje izquierdo, descriptor y párrafo |
| Prueba → detalle | Llega a una sección editorial | Una imagen o grupo secundario sube 12 px hasta 0 y pasa de opacidad parcial a completa en 420 ms | Títulos, enlaces y altura reservada |
| Detalle → principios | Cruza el límite de color | El azul entra con el borde de la sección. Un único grupo de iconos puede asentarse después | Sin fundido de toda la ventana. Texto en su color final en cada superficie |
| Principios → contacto → pie | Continúa bajando | El blanco enmarca la invitación y el pie recupera el azul | Botón siempre activo. Sin parallax ni pausa forzada |
| Regreso | Sube, vuelve con Atrás o abre un ancla | Actualiza la sección activa y deja visible el destino | No reinicies entradas ni fuerces el inicio |

Usa una salida suave como `cubic-bezier(.22,1,.36,1)` para entradas. Elige un solo gesto dominante por vista. Para un grupo de hasta tres elementos, escalona 60 ms por elemento como máximo. Evita combinar zoom, traslación y aparición en el mismo objeto. Si la página se entiende mejor quieta, elimina el gesto.

## Controles y estados

- **Navegación.** Conserva los 100 px de cabecera de DESIGN.md en escritorio. Si se fija, utiliza el isotipo previsto y reserva el espacio desde el inicio. No añadas una barra de utilidades vacía. Menú desplegable alineado al disparador, apertura con clic, Enter o Espacio, cierre con Escape y retorno de foco. El hover puede anticipar la apertura y debe permitir cruzar al panel. En móvil usa un botón con nombre y estado expandido. Si el menú es modal, confina el foco y restituye la posición al cerrar.
- **Índice de SVZ.** Usa enlaces con fragmento. En escritorio limita el lateral al alto de su sección. Marca con `aria-current="location"` y un subrayado el último título que cruzó el borde inferior de las barras. Al llegar al final selecciona también la última sección corta. Calcula `scroll-padding-top` con la altura real de barras persistentes. En móvil deja desplazamiento horizontal local y revela la opción activa sin mover verticalmente la página. Si ocupa demasiado, usa un desplegable.
- **Enlaces y botones.** En 160–220 ms cambia subrayado o fondo y desplaza una flecha hasta 3 px. Conserva ancho y posición del texto. El foco se dibuja inmediatamente. Comprueba contraste antes de usar el cian sobre blanco. Si falla, conserva un color de texto legible de DESIGN.md y aplica el acento al detalle gráfico. Documenta cualquier conflicto de marca.
- **Galería de hitos de Labaton.** Anterior y siguiente desplazan un hito completo en 320–420 ms. Fija los controles fuera de la pista y desactiva el extremo correspondiente. Admite toque y teclado, conserva el foco en el control cuando proceda y comunica la posición. Sin avance automático ni conversión de rueda vertical en desplazamiento lateral. En móvil prioriza una lista cronológica si el texto es largo.
- **Video.** Indica reproducción con botón etiquetado y título siempre visible. En hover o foco cambia el fondo del control en 180 ms. Abre solo por activación. Si hay diálogo, ofrece cierre visible y Escape, pausa al cerrar y devuelve el foco. Incluye subtítulos o alternativa textual.
- **Filas y servicios.** Conserva la alineación al seleccionar. No ocultes la acción hasta el hover. Si se expande una respuesta, vincula botón y panel mediante `aria-controls` y `aria-expanded`. El contenido debe poder crecer al cambiar el ancho o el idioma.

## Implementación resistente

El HTML se entrega visible. Para entradas opcionales usa un IntersectionObserver de una sola ejecución, por ejemplo con margen inferior de −8 % y umbral 0. Al entrar, anima con Web Animations y deja intacto el estilo base al terminar. Omite lo ya visible al cargar y los destinos de ancla o foco. Si falla el observador, conserva el estado final. Reserva dimensiones de medios. No difieras la imagen principal. Evita escuchar cada píxel de scroll para medir y escribir en el mismo ciclo.

Con `prefers-reduced-motion: reduce` omite animaciones de entrada, escalonado, zoom y scroll suave. Aplica cambios de estado de inmediato, conserva los indicadores y permite recorrer todo el contenido. Si la preferencia cambia en vivo, finaliza los efectos decorativos en curso.

## Prueba de aceptación

1. Revisa 1440 × 900, 768 px y 390 × 844 con el texto real. Compara apertura, primer límite de sección, tramo denso y cierre con el atlas. Comprueba que el orden visual y de teclado coincide y que no hay desbordamiento horizontal de página.
2. Baja despacio, cruza rápido dos secciones y vuelve. Detente a mitad de cada frontera. Busca textos desvanecidos, saltos por fuentes o medios, controles que pierden contraste y elementos persistentes que cubren títulos.
3. Abre directamente el último fragmento. Prueba Atrás, Tab, Shift+Tab, Enter y Escape, toque sin hover y zoom al 200 %. Verifica el indicador activo y la salida de cada control. Comprueba contraste de texto normal de al menos 4.5:1 y de texto grande de 3:1.
4. Repite con movimiento reducido y con JavaScript bloqueado para las entradas decorativas. Comprueba que ninguna prueba, cifra o acción desaparece. Verifica la variante inglesa si existe.
5. Registra por incidencia página, ancho, gesto, resultado esperado y captura. Para un cambio de movimiento adjunta inicio, estado intermedio y final o una grabación corta. Indica expresamente lo que quedó sin probar.

## Variante Palantir para portada y plataformas

- **Salida de la escena.** Mantén el H1 completo desde el primer render. Si aplicas una máscara, limita el recorte al medio decorativo en el último tercio de su paso por la pantalla. La siguiente superficie sube con el documento. No fijes la rueda ni exijas completar el video. Con movimiento reducido muestra un fotograma estático. Si el fondo se reproduce solo, proporciona pausa accesible, sin sonido y con imagen de reserva.
- **Cruce de navegación.** Si el encabezado persiste sobre el medio, usa un fondo que garantice contraste incluso cuando el límite atraviesa media barra. Al llegar al tramo claro cambia logo y controles juntos. Repite hacia arriba y prueba con el video detenido en su fotograma más luminoso.
- **Selector opcional.** Para dos o más demostraciones reales, muestra el nombre activo, el medio correspondiente y su enlace dentro de un marco estable. Cambia por activación explícita con ratón, toque o teclado. Actualiza el texto y el destino juntos. Funde solo los medios durante 200–300 ms si ya están disponibles. Si cambia la selección rápidamente, descarta cargas anteriores. En móvil conserva acceso a todas las opciones y una alternativa para ver la lista completa.
- **Prueba específica.** Detente en cada paso de la secuencia, invierte la dirección y activa dos opciones seguidas. Verifica que título, imagen y destino coinciden. Con medios bloqueados, el catálogo y los enlaces deben seguir operativos. Si hay controles inferiores reserva su altura y el área segura del dispositivo, también al enfocar el último enlace.