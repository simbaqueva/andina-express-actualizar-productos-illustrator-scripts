DIAGNÓSTICO: Instrucciones de uso

Resumen
- Script: `diagnostico_ai.jsx`
- Objetivo: Exportar estructura y metadatos del documento de Adobe Illustrator a un archivo de texto.
- Salida por defecto: C:\Users\janus\Downloads\19 marzo 2026\reporte_illustrator.txt

Scripts (orden)
1. diagnostico_ai.jsx — único script del repositorio. Ejecutar primero.

Requisitos
- Adobe Illustrator instalado (compatible con ExtendScript).
- Un documento abierto en Illustrator para diagnosticar.
- Permisos de escritura en la carpeta de salida.

Paso a paso: qué hace el script
1. Verifica si hay documentos abiertos. Si no hay ninguno muestra una alerta y finaliza.
2. Obtiene el documento activo (`app.activeDocument`).
3. Abre/crea el archivo de salida en la ruta fija: `C:\Users\janus\Downloads\19 marzo 2026\reporte_illustrator.txt` y lo deja en modo escritura.
4. Escribe encabezados con nombre del documento y dimensiones en puntos (pt).
5. Recorre las capas (`doc.layers`) y escribe su nombre.
6. Recorre `doc.textFrames` y para cada marco escribe: ID, contenido, posición (`left`, `top`), tamaño, y (si se puede leer) nombre de fuente, tamaño de fuente y justificación. Usa try/catch si no puede leer atributos.
7. Recorre `doc.placedItems` (imágenes colocadas) y escribe: ID, nombre, posición, tamaño y ruta de archivo si está disponible (si está incrustada, registra como incrustado/no encontrado).
8. Recorre `doc.groupItems` y escribe posición y cantidad de elementos dentro.
9. Cierra el archivo de salida y muestra una alerta indicando la ruta del informe.

Cómo ejecutar (métodos)
Método A — Desde Illustrator (recomendado rápido)
- Abrir Adobe Illustrator.
- Abrir el documento que quieres diagnosticar.
- Menú `Archivo > Scripts > Otro script...` y seleccionar `diagnostico_ai.jsx`.
- Esperar la alerta de completado; abrir el archivo `reporte_illustrator.txt` en la ruta indicada.

Método B — Instalar en la carpeta de Scripts de Illustrator
- Copiar `diagnostico_ai.jsx` en la carpeta de scripts de Illustrator (ejemplo Windows):
  `C:\Program Files\Adobe\Adobe Illustrator <versión>\Presets\es_ES\Scripts\`
- Reiniciar Illustrator; el script aparecerá en `Archivo > Scripts`.
- Ejecutar desde el menú cuando el documento esté abierto.

Método C — Usar ExtendScript Toolkit o depurador (para desarrolladores)
- Abrir `diagnostico_ai.jsx` en ExtendScript Toolkit o VSCode con la extensión de ExtendScript.
- Seleccionar `Adobe Illustrator` como objetivo y ejecutar.

Notas importantes
- La ruta de salida está codificada en el script. Para cambiarla editar la línea que define `outputFile`:
  `var outputFile = new File("C:\\Users\\janus\\Downloads\\19 marzo 2026\\reporte_illustrator.txt");`
  Cambia la ruta según tu preferencia.
- El script usa unidades en puntos (pt). Si necesitas otras unidades, conviértelas después o modifica el script.
- Algunos atributos pueden lanzar errores si el elemento está protegido, oculto o tiene propiedades inusuales; el script captura esas excepciones en puntos críticos.
- Asegúrate de que la carpeta de destino exista; si no existe, crea la carpeta o usa una ruta válida.

Errores comunes y solución rápida
- "Abre el archivo antes de ejecutar el diagnóstico." — Abre un documento en Illustrator antes de correr el script.
- Archivo de salida no creado — Verifica permisos y existencia de la carpeta; modifica la ruta si es necesario.

Cambios sugeridos (opcional)
- Reemplazar la ruta fija por un diálogo `Folder.selectDialog()` o `File.saveDialog()` para elegir destino en tiempo de ejecución.
- Añadir más detalles por elemento (capas ocultas, efectos aplicados, vinculación rota).

Archivo de salida por defecto
- `C:\Users\janus\Downloads\19 marzo 2026\reporte_illustrator.txt`

Contacto / Siguientes pasos
- Si quieres, puedo actualizar el script para pedir la ruta de salida por diálogo y añadir más campos al reporte.
