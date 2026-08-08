# Andina Express - Scripts de Automatización para Illustrator

Colección de scripts ExtendScript (.jsx) para automatizar la actualización de plantillas de productos en Adobe Illustrator.

## 📁 Estructura del Proyecto

```
19 marzo 2026/
├── diagnostico_ai.jsx              # Script de diagnóstico
├── actualizar_plantilla.jsx        # Actualización básica
├── actualizar_plantilla_organizada.jsx  # Actualización con grupos
├── final_update.jsx                # Actualización precisa (recomendado)
├── INSTRUCCIONES_DIAGNOSTICO.md    # Guía del script de diagnóstico
├── imagenes de producto/           # Carpeta con imágenes de productos
│   ├── AGUA GLACIAL X 600ml BOTELLA PACKA X 18 UND.png
│   ├── VINO CLOS DE PIRQUE TINTO 12v.png
│   ├── AGUARDIENTE NECTAR x 1000ml CLUB 24v.png
│   ├── CERVEZA AGUILA x 330ml LATA.png
│   ├── SUERO ELECTROLIT x 625ml SABORES.png
│   ├── CERVEZA CORONA x 269ml EXTRA 4.5v LATA.png
│   ├── LIMP BALI x 4000ml BRISA MARINA.png
│   └── PH FAMILIA x 1 EXPERT.png
└── README.md                       # Este archivo
```

## 🚀 Scripts Disponibles

| Script | Descripción | Uso |
|--------|-------------|-----|
| `diagnostico_ai.jsx` | Exporta la estructura del documento a un archivo de texto | Paso 1 - Análisis |
| `actualizar_plantilla.jsx` | Actualización básica de productos | Alternativa |
| `actualizar_plantilla_organizada.jsx` | Actualización trabajando con grupos | Alternativa |
| `final_update.jsx` | Actualización precisa basada en diagnóstico | **Recomendado** |

## 📋 Productos a Actualizar

| # | Producto | Precio | Archivo de Imagen |
|---|----------|--------|-------------------|
| 1 | AGUA GLACIAL x 600ml PACK X18 | $ 14.400 | AGUA GLACIAL X 600ml BOTELLA PACKA X 18 UND.png |
| 2 | VINO CLOS DE PIRQUE TINTO 12% | $ 15.500 | VINO CLOS DE PIRQUE TINTO 12v.png |
| 3 | AGUARDIENTE NECTAR CLUB 1L | $ 47.800 | AGUARDIENTE NECTAR x 1000ml CLUB 24v.png |
| 4 | CERVEZA AGUILA x 330ml LATA | $ 17.500 | CERVEZA AGUILA x 330ml LATA.png |
| 5 | SUERO ELECTROLIT SABORES | $ 7.500 | SUERO ELECTROLIT x 625ml SABORES.png |
| 6 | CERVEZA CORONA x 269ml LATA | $ 14.500 | CERVEZA CORONA x 269ml EXTRA 4.5v LATA.png |
| 7 | COMBO: LIMP BALI 4L + BLANQ 2L | $ 10.000 | LIMP BALI x 4000ml BRISA MARINA.png |
| 8 | PH FAMILIA x 1 EXPERT | $ 2.300 | PH FAMILIA x 1 EXPERT.png |

## 🔧 Requisitos

- Adobe Illustrator instalado (compatible con ExtendScript)
- Documento `.ai` abierto con la plantilla a actualizar
- Carpeta `imagenes de producto/` con las imágenes correspondientes
- Permisos de escritura en la carpeta del proyecto

## 🔄 Proceso de Ejecución

### Paso 1: Diagnóstico

Ejecuta `diagnostico_ai.jsx` para analizar la estructura del documento:

1. Abrir Adobe Illustrator
2. Abrir el documento `.ai` a diagnosticar
3. Menú `Archivo > Scripts > Otro script...`
4. Seleccionar `diagnostico_ai.jsx`
5. El script genera `reporte_illustrator.txt` con la estructura del documento

**Salida:** `reporte_illustrator.txt` - Contiene capas, textos, imágenes y grupos del documento.

### Paso 2: Actualización (Método Recomendado)

Ejecuta `final_update.jsx` para actualizar la plantilla:

1. Abrir Adobe Illustrator
2. Abrir el documento `.ai` con la plantilla
3. Menú `Archivo > Scripts > Otro script...`
4. Seleccionar `final_update.jsx`
5. El script actualizará automáticamente:
   - Precios (busca precios antiguos como anclas)
   - Nombres de productos
   - Imágenes de productos

**Nota:** El script busca precios antiguos específicos como referencia para ubicar cada producto.

## 🛠️ Instalación Alternativa

Para agregar los scripts al menú de Illustrator:

1. Copiar los archivos `.jsx` a:
   ```
   C:\Program Files\Adobe\Adobe Illustrator <versión>\Presets\es_ES\Scripts\
   ```
2. Reiniciar Illustrator
3. Los scripts aparecerán en `Archivo > Scripts`

## ⚠️ Notas Importantes

- **Backup:** Siempre guarda una copia del archivo `.ai` original antes de ejecutar los scripts de actualización.
- **Rutas:** Los scripts usan rutas fijas. Si mueves la carpeta, edita las rutas en los scripts.
- **Imágenes:** Verifica que todas las imágenes existan en `imagenes de producto/` antes de ejecutar.
- **Precios de ancla:** `final_update.jsx` busca precios antiguos específicos. Si cambiaron, actualiza el `slotMap` en el script.

## 📝 Cambiar Ruta de Salida

Para modificar la ruta de salida del diagnóstico, edita esta línea en `diagnostico_ai.jsx`:

```javascript
var outputFile = new File("C:\\Users\\janus\\Downloads\\19 marzo 2026\\reporte_illustrator.txt");
```

## 🐛 Solución de Problemas

| Error | Solución |
|-------|----------|
| "Abre el archivo antes de ejecutar" | Abre un documento en Illustrator antes de correr el script |
| "Se detectaron solo X campos de precio" | Verifica que los textos con `$` estén presentes en la plantilla |
| Imagen no actualizada | Verifica que el archivo de imagen exista en `imagenes de producto/` |
| Archivo de salida no creado | Verifica permisos de escritura en la carpeta destino |

## 📄 Archivos de Salida

- `reporte_illustrator.txt` - Reporte de diagnóstico con la estructura del documento

## 👤 Autor

**Antigravity** - Scripts de automatización para Andina Express

## 📅 Fecha

Marzo 2026
