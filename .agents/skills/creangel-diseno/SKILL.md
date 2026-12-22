---
name: creangel-diseno
description: Diseñar, implementar o revisar páginas públicas de CREANGEL e IFINDIT. Usar para composición, jerarquía, navegación, scroll, transiciones, animación y adaptación móvil del portal.
---

# Dirección de diseño de CREANGEL

Busca la claridad institucional de Labaton. Al recorrer la página se debe poder contar qué ofrece CREANGEL, qué evidencia lo sostiene y cómo dar el siguiente paso. La personalidad viene de la escala relativa, las alineaciones, la fotografía y el cambio de ritmo.

Antes de rediseñar inspecciona el portal vigente en navegador y conserva un inventario de contenido, navegación, destinos y acciones. Diseña directamente en el proyecto. Tras cada cambio al portal reconstruye Docker local según AGENTS.md. Consulta [diagramas y referencias aportadas](references/diagramas.md) para producto y arquitectura.

1. Lee [DESIGN.md](../../../DESIGN.md). Conserva logos, familias, pesos, escala, paleta, contenedores y separaciones por rol y breakpoint, incluidas las excepciones locales. El CSS actual puede diferir. Conserva el texto aprobado, nombres de producto, enlaces y traducciones. Si falta una cifra, fecha o foto verificable, cambia la composición para prescindir de ella.
2. Abre [el análisis visual](references/atlas.md) y mira como mínimo la apertura, el giro a azul y el móvil. Para portada, productos y plataforma, estudia además la apertura de Palantir, su catálogo y su adaptación móvil. Elige otra referencia secundaria solo para resolver un problema concreto. La galería local permite comparar pasos, tamaños y cierres.
3. Traza el recorrido con contenido real antes de programar. Para cada sección identifica pregunta, elemento dominante, evidencia, acción si procede y qué permanece estable al pasar a la siguiente. Sigue [las reglas de interacción y pruebas](references/movimiento.md).
4. Reconstruye la aplicación local y espera la activación antes de entregar. Reserva las revisiones manuales y capturas para cuando el usuario las solicite.

## Composición común

- Mantén un eje común de 1170 px en escritorio. Fondea a sangre cuando cambie el capítulo y alinea título, filete, texto y acción al contenedor. Introduce una sección importante con rótulo corto y regla fina. Usa el espacio vacío de una columna para dar jerarquía sin inflar los márgenes de marca.
- Alterna una afirmación breve y una explicación más densa. Combina 555–570 px por lado para dos piezas de peso similar. Usa 690 px para el argumento si el otro lado es una prueba breve. Una sola idea dominante por vista. Reserva las cajas para objetos que se puedan abrir o comparar. Agrupa el resto con alineación y líneas.
- Da al blanco la lectura, al azul corporativo la pausa y al gris claro la transición al contacto. Sobre azul usa la variante de marca y texto para oscuro. Si el fondo es fotográfico, controla el recorte y comprueba contraste en cada ancho. Reserva el botón primario para la acción principal. Respeta su radio y tamaño de DESIGN.md aunque la referencia sea rectangular.
- Usa fotografía propia de personas trabajando o una vista legible del producto. Una miniatura de video necesita contenido reproducible. Evita interfaces inventadas, cifras de terceros, fotografías de las referencias, adornos sin relación con la marca y filas consecutivas de paneles con sombra.
- En móvil conserva el orden de lectura en el DOM. A 390 px deja unos 351 px útiles, apila prueba y explicación, y conserva el foco de la foto. A 768 prueba si caben las columnas con los textos más largos antes de dividir. No comprimas la tipografía para conservar columnas.

## Aplicación según la página

**Inicio** · En [la portada actual](../../../public/index.html), mantén «Encuentre lo que sabe su organización.» sobre una apertura de contraste alto, H1 de portada de unos 575 px. Haz visible el comienzo de la siguiente idea en pantallas altas. Bajo «Su información tiene más de una forma de ser útil.» agrupa los enlaces existentes de productos y plataforma en filas con nombre, descripción disponible y señal de enlace. Conserva todos los destinos. Pasa a «De las fuentes al trabajo de cada equipo.» con una explicación visual, después a evidencia de empresa y al contacto. Si la demostración ya domina la pantalla, deja el texto siguiente quieto.

**Empresa y casos** · Abre con el título interior y una prueba documentada junto al argumento. Sigue con material real, relato a dos columnas y un bloque azul para principios o resultados. Usa cronología solo si hay hitos fechados. Para casos, muestra problema, intervención y resultado verificable. Termina en un único contacto y pie ordenado.

**Tecnología y catálogo IFINDIT** · Palantir guía cómo presentar tecnología. Abre con una escena propia que sitúe el problema y pasa a una frase de utilidad antes de enumerar capacidades. Para comparar productos, usa filas anchas con nombre, función breve y enlace. Mantén el orden del catálogo al pasar a móvil. Si hay material real, incorpora una vista previa vinculada a la selección. Vuelve al ritmo de Labaton para resultados, confianza y contacto. Evita apilar una segunda portada o añadir un segundo H1.

**Producto o solución** · Usa el índice de SVZ cuando haya varias secciones con destino propio. Enfrenta cada capacidad con su aplicación o captura. Mantén las especificaciones en filas legibles. El cambio a azul señala una consecuencia o prueba importante. Si la página es corta, omite el índice.

**Recursos, búsqueda, soporte y formularios** · Prioriza encontrar, leer y completar. Aplica la jerarquía de filas de Schuster, etiquetas y divisores. Conserva filtros, estados y foco. Evita entradas escalonadas en resultados, campos y errores. La acción propia de la tarea puede sustituir el cierre comercial.
