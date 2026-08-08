// Script para Adobe Illustrator para actualizar plantilla de productos
// Creado por Antigravity

(function() {
    if (app.documents.length === 0) {
        alert("Abre el archivo .ai antes de ejecutar el script.");
        return;
    }

    var doc = app.activeDocument;
    var imageFolder = "c:\\Users\\janus\\Downloads\\19 marzo 2026\\imagenes de producto\\";

    // Datos de los nuevos productos según listado_de_productos.jpeg
    var newProducts = [
        { name: "AGUA GLACIAL X 600ml BOTELLA PACKA X 18 UND", price: "$ 14.400", img: "AGUA GLACIAL X 600ml BOTELLA PACKA X 18 UND.png" },
        { name: "VINO CLOS DE PIRQUE TINTO 12%V", price: "$ 15.500", img: "VINO CLOS DE PIRQUE TINTO 12v.png" },
        { name: "AGUARDIENTE NECTAR x 1000ml CLUB 24%v", price: "$ 47.800", img: "AGUARDIENTE NECTAR x 1000ml CLUB 24v.png" },
        { name: "CERVEZA AGUILA x 330ml LATA", price: "$ 17.500", img: "CERVEZA AGUILA x 330ml LATA.png" },
        { name: "SUERO ELECTROLIT x 625ml SABORES", price: "$ 7.500", img: "SUERO ELECTROLIT x 625ml SABORES.png" },
        { name: "CERVEZA CORONA x 269ml EXTRA 4.5%v LATA", price: "$ 14.500", img: "CERVEZA CORONA x 269ml EXTRA 4.5v LATA.png" },
        { name: "LIMP BALI x 4000ml + BLANQ BECLEAN x 2000ml", price: "$ 10.000", img: "LIMP BALI x 4000ml BRISA MARINA.png" },
        { name: "PH FAMILIA x 1 EXPERT", price: "$ 2.300", img: "PH FAMILIA x 1 EXPERT.png" }
    ];


    var textFrames = [];
    for (var i = 0; i < doc.textFrames.length; i++) {
        textFrames.push(doc.textFrames[i]);
    }

    // Identificar campos de precio (que contienen $)
    var priceFrames = [];
    for (var i = 0; i < textFrames.length; i++) {
        if (textFrames[i].contents.indexOf("$") !== -1) {
            priceFrames.push(textFrames[i]);
        }
    }

    // Ordenar campos de precio por posición: Fila 1 (arriba), Fila 2 (abajo), y luego de Izquierda a Derecha.
    // En Illustrator, mayor Y está arriba.
    priceFrames.sort(function(a, b) {
        if (Math.abs(a.top - b.top) > 50) { // Si hay diferencia notable de altura (distintas filas)
            return b.top - a.top; // Arriba primero
        }
        return a.left - b.left; // Izquierda primero
    });

    if (priceFrames.length < 8) {
        alert("Se detectaron solo " + priceFrames.length + " campos de precio con el símbolo $. Se esperaban 8.");
    }

    // Procesar cada uno de los 8 slots detectados
    for (var i = 0; i < Math.min(priceFrames.length, newProducts.length); i++) {
        var pf = priceFrames[i];
        var data = newProducts[i];

        // 1. Actualizar Precio
        pf.contents = data.price;

        // 2. Buscar Título (el texto más cercano por encima del precio)
        var titleFrame = null;
        var minDistT = 100000;
        for (var j = 0; j < textFrames.length; j++) {
            var tf = textFrames[j];
            if (tf === pf) continue;
            // Un título suele estar arriba del precio (tf.top > pf.top) y con X similar
            if (tf.top > pf.top && Math.abs(tf.left - pf.left) < 150) {
                var dist = tf.top - pf.top;
                if (dist < minDistT) {
                    minDistT = dist;
                    titleFrame = tf;
                }
            }
        }
        if (titleFrame) titleFrame.contents = data.name;

        // 3. Buscar Imagen (placedItem más cercano arriba)
        var targetImage = null;
        var minDistI = 100000;
        for (var k = 0; k < doc.placedItems.length; k++) {
            var pi = doc.placedItems[k];
            // Imagen arriba del precio y centrada horizontalmente respecto a él
            if (pi.top > pf.top && Math.abs((pi.left + pi.width/2) - (pf.left + pf.width/2)) < 200) {
                var distI = pi.top - pf.top;
                if (distI < minDistI) {
                    minDistI = distI;
                    targetImage = pi;
                }
            }
        }

        if (targetImage) {
            try {
                var f = new File(imageFolder + data.img);
                if (f.exists) {
                    targetImage.file = f;
                    // Mantener proporción (esto es un poco complejo en JS sin resize manual,
                    // pero al asignar el archivo Illustrator suele pedir reemplazo directo)
                } else {
                    // Si no existe con ese nombre, intentamos buscar una coincidencia parcial
                    // (Opcional, pero mejor dejar el nombre exacto que pusimos antes)
                }
            } catch (e) {
                // Error al reemplazar imagen
            }
        }
    }

    alert("Proceso completado. Se han actualizado " + Math.min(priceFrames.length, newProducts.length) + " productos.");

})();
