# Portal CREANGEL

Para diseñar, implementar o revisar la interfaz pública, lee [DESIGN.md](DESIGN.md) y aplica [$creangel-diseno](.agents/skills/creangel-diseno/SKILL.md). Si tu herramienta no descubre skills, sigue ese Markdown directamente. Abre las capturas pertinentes antes de decidir la composición y contrasta el resultado con ellas en escritorio y móvil.

La marca se rige por DESIGN.md. Labaton guía la composición institucional y el ritmo general. Para la apertura tecnológica, la presentación de plataformas y la exploración de productos IFINDIT, consulta también Palantir en el atlas de la skill. Las referencias son material interno de consulta y quedan fuera de public/. Estas instrucciones no requieren cambios visuales en tareas de infraestructura o datos.

Para todo rediseño, primero inspecciona la página vigente en escritorio y móvil e inventaría textos, enlaces y recursos. Diseña e itera directamente en el código. Para gráficos de producto sigue la [guía de diagramas](.agents/skills/creangel-diseno/references/diagramas.md).
## Reconstrucción local obligatoria

Después de cada cambio al portal, reconstruye la aplicación local con `docker compose -f compose.local.yaml build init` y, si termina correctamente, ejecuta `docker compose -f compose.local.yaml up -d --no-build`. Conserva los volúmenes. Espera a que el servicio builder anuncie la activación de la nueva versión en http://127.0.0.1:8785/. Si falla, informa del error. Omite las comprobaciones manuales adicionales salvo solicitud del usuario. La reconstrucción local no autoriza desplegar a producción.