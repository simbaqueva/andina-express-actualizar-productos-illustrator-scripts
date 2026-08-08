// Final Script for Adobe Illustrator - Precise Update
// Based on diagnostic report of 'Sin título-1 copia.ai'

(function() {
    if (app.documents.length === 0) {
        alert("Abre el archivo antes de ejecutar.");
        return;
    }

    var doc = app.activeDocument;
    var imgPath = "c:\\Users\\janus\\Downloads\\19 marzo 2026\\imagenes de producto\\";

    // Mapping: OLD Price Anchor -> New Data
    // Note: prices from diagnostic report used as anchor keys.
    var slotMap = [
        { oldPrice: "$15.400", newPrice: "$ 14.400", newName: "AGUA GLACIAL x 600ml PACK X18", newImg: "AGUA GLACIAL X 600ml BOTELLA PACKA X 18 UND.png" },
        { oldPrice: "$30.000", newPrice: "$ 15.500", newName: "VINO CLOS DE PIRQUE TINTO 12%", newImg: "VINO CLOS DE PIRQUE TINTO 12v.png" },
        { oldPrice: "$38.500", newPrice: "$ 47.800", newName: "AGUARDIENTE NECTAR CLUB 1L", newImg: "AGUARDIENTE NECTAR x 1000ml CLUB 24v.png" },
        { oldPrice: "$4.900", newPrice: "$ 17.500", newName: "CERVEZA AGUILA x 330ml LATA", newImg: "CERVEZA AGUILA x 330ml LATA.png" },
        { oldPrice: "$19.200", newPrice: "$ 7.500", newName: "SUERO ELECTROLIT SABORES", newImg: "SUERO ELECTROLIT x 625ml SABORES.png" },
        { oldPrice: "$17.500", newPrice: "$ 14.500", newName: "CERVEZA CORONA x 269ml LATA", newImg: "CERVEZA CORONA x 269ml EXTRA 4.5v LATA.png" },
        { oldPrice: "$14.500", newPrice: "$ 10.000", newName: "COMBO: LIMP BALI 4L + BLANQ 2L", newImg: "LIMP BALI x 4000ml BRISA MARINA.png" },
        { oldPrice: "$18.100", newPrice: "$ 2.300", newName: "PH FAMILIA x 1 EXPERT", newImg: "PH FAMILIA x 1 EXPERT.png" }
    ];

    var tfs = doc.textFrames;
    var pis = doc.placedItems;

    for (var i = 0; i < slotMap.length; i++) {
        var slot = slotMap[i];
        var anchorFound = false;
        var pFrame = null;

        // 1. Find Price Frame (Anchor)
        for (var j = 0; j < tfs.length; j++) {
            if (tfs[j].contents.replace(/\s/g, "") === slot.oldPrice.replace(/\s/g, "")) {
                pFrame = tfs[j];
                pFrame.contents = slot.newPrice;
                anchorFound = true;
                break;
            }
        }

        if (anchorFound && pFrame) {
            // 2. Find closest description frame above it (within 150px)
            var dFrame = null;
            var minDistD = 100000;
            for (var k = 0; k < tfs.length; k++) {
                var tf = tfs[k];
                if (tf === pFrame) continue;
                if (Math.abs(tf.left - pFrame.left) < 100 && tf.top > pFrame.top) {
                    var dist = tf.top - pFrame.top;
                    if (dist < minDistD) {
                        minDistD = dist;
                        dFrame = tf;
                    }
                }
            }
            if (dFrame) {
                dFrame.contents = slot.newName;
                dFrame.textRange.characterAttributes.size = 20; // Safe size to prevent overlap
                dFrame.paragraphs[0].paragraphAttributes.justification = Justification.CENTER;
            }

            // 3. Find closest image above it
            var img = null;
            var minDistI = 100000;
            for (var l = 0; l < pis.length; l++) {
                var pi = pis[l];
                if (pi.top > pFrame.top && Math.abs((pi.left + pi.width/2) - (pFrame.left + pFrame.width/2)) < 150) {
                    var dI = pi.top - pFrame.top;
                    if (dI < minDistI) {
                        minDistI = dI;
                        img = pi;
                    }
                }
            }

            if (img) {
                var f = new File(imgPath + slot.newImg);
                if (f.exists) {
                    var boxSize = 180;
                    img.file = f;
                    var sc = Math.min(boxSize / img.width, boxSize / img.height);
                    img.width *= sc;
                    img.height *= sc;
                    // Center it
                    img.left = pFrame.left + pFrame.width/2 - img.width/2;
                    img.top = pFrame.top + 220; // Corrected height based on screenshot
                }
            }
        }
    }

    alert("¡Proceso finalizado con éxito! La plantilla está actualizada.");

})();
