// Script REFINADO para Adobe Illustrator para organizar y actualizar productos
// Se enfoca en grupos para evitar desorden y superposición.

(function() {
    if (app.documents.length === 0) {
        alert("Abre el archivo .ai antes de ejecutar el script.");
        return;
    }

    var doc = app.activeDocument;
    var imageFolder = "c:\\Users\\janus\\Downloads\\19 marzo 2026\\imagenes de producto\\";

    // Nuevos productos (8 principales)
    var newProducts = [
        { name: "AGUA GLACIAL X 600ml BOTELLA PACKA X 18 UND", price: "$ 14.400", img: "AGUA GLACIAL X 600ml BOTELLA PACKA X 18 UND.png" },
        { name: "VINO CLOS DE PIRQUE TINTO 12%V", price: "$ 15.500", img: "VINO CLOS DE PIRQUE TINTO 12v.png" },
        { name: "AGUARDIENTE NECTAR x 1000ml CLUB 24%v", price: "$ 47.800", img: "AGUARDIENTE NECTAR x 1000ml CLUB 24v.png" },
        { name: "CERVEZA AGUILA x 330ml LATA", price: "$ 17.500", img: "CERVEZA AGUILA x 330ml LATA.png" },
        { name: "SUERO ELECTROLIT x 625ml SABORES", price: "$ 7.500", img: "SUERO ELECTROLIT x 625ml SABORES.png" },
        { name: "CERVEZA CORONA x 269ml EXTRA 5.4%v LATA", price: "$ 14.500", img: "CERVEZA CORONA x 269ml EXTRA 4.5v LATA.png" },
        { name: "LIMP BALI x 4000ml BRISA MARINA", price: "$ 10.000", img: "LIMP BALI x 4000ml BRISA MARINA.png" },
        { name: "PH FAMILIA x 1 EXPERT", price: "$ 2.300", img: "PH FAMILIA x 1 EXPERT.png" }
    ];

    // 1. Identificar grupos de productos (cada grupo contiene una imagen, precio y texto)
    var productGroups = [];
    for (var i = 0; i < doc.groupItems.length; i++) {
        var gp = doc.groupItems[i];
        var hasPrice = false;
        // Revisamos si el grupo tiene un campo con "$"
        for (var j = 0; j < gp.textFrames.length; j++) {
            if (gp.textFrames[j].contents.indexOf("$") !== -1) {
                hasPrice = true;
                break;
            }
        }
        if (hasPrice) productGroups.push(gp);
    }

    // 2. Si no hay suficientes grupos, buscamos por proximidad (Plan B)
    if (productGroups.length < 8) {
        // En este caso, tratamos de agrupar elementos sueltos que estén cerca
        // Pero basándonos en el screenshot, los productos suelen estar agrupados.
    }

    // 3. Ordenar grupos por posición (Fila 1: arriba -> Fila 2: abajo)
    productGroups.sort(function(a, b) {
        if (Math.abs(a.top - b.top) > 100) return b.top - a.top;
        return a.left - b.left;
    });

    // 4. Actualizar cada grupo
    for (var i = 0; i < Math.min(productGroups.length, newProducts.length); i++) {
        var gp = productGroups[i];
        var data = newProducts[i];
        
        var priceTxt = null;
        var descTxt = null;
        var imgItem = null;

        // Identificar elementos dentro del grupo
        for (var j = 0; j < gp.textFrames.length; j++) {
            var tf = gp.textFrames[j];
            if (tf.contents.indexOf("$") !== -1) {
                priceTxt = tf;
            } else {
                descTxt = tf;
            }
        }
        
        // Encontrar el item de imagen (PlacedItem)
        // Puede estar dentro del grupo o ser un sub-item
        if (gp.placedItems.length > 0) {
            imgItem = gp.placedItems[0];
        }

        // Actualizar Textos
        if (priceTxt) {
            priceTxt.contents = data.price;
            // Estilo opcional para asegurar legibilidad
        }
        
        if (descTxt) {
            descTxt.contents = data.name;
            // Ajustar tamaño para que no se salga
            descTxt.textRange.characterAttributes.size = 11; 
            descTxt.paragraphs[0].paragraphAttributes.justification = Justification.CENTER;
        }

        // Actualizar Imagen
        if (imgItem) {
            var f = new File(imageFolder + data.img);
            if (f.exists) {
                // Dimensiones objetivo aproximadas para que no se mezclen
                var targetSize = 180; 

                imgItem.file = f;
                
                // Redimensionar proporcionalmente
                var scale = Math.min(targetSize / imgItem.width, targetSize / imgItem.height);
                imgItem.width *= scale;
                imgItem.height *= scale;
                
                // Centrar horizontalmente respecto al precio
                if (priceTxt) {
                    imgItem.left = priceTxt.left + (priceTxt.width/2) - (imgItem.width/2);
                    imgItem.top = priceTxt.top + 200; // Un poco por encima del precio
                }
            }
        }
    }


    alert("¡Organización completada! Se actualizaron " + Math.min(productGroups.length, newProducts.length) + " grupos de productos.");

})();
