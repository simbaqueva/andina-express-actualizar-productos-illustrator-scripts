// Script de Diagnóstico para Adobe Illustrator
// Exporta la estructura del documento a un archivo de texto para análisis.

(function() {
    if (app.documents.length === 0) {
        alert("Abre el archivo antes de ejecutar el diagnóstico.");
        return;
    }

    var doc = app.activeDocument;
    var outputFile = new File("c:\\Users\\janus\\Downloads\\19 marzo 2026\\reporte_illustrator.txt");
    outputFile.open("w");
    outputFile.writeln("=== DIAGNÓSTICO DE ILLUSTRATOR: " + doc.name + " ===");
    outputFile.writeln("Dimensiones: " + doc.width + "x" + doc.height + " pt");
    outputFile.writeln("\n--- CAPAS ---");

    for (var i = 0; i < doc.layers.length; i++) {
        outputFile.writeln("Capa " + (i+1) + ": " + doc.layers[i].name);
    }

    outputFile.writeln("\n--- ELEMENTOS DE TEXTO ---");
    for (var i = 0; i < doc.textFrames.length; i++) {
        var tf = doc.textFrames[i];
        outputFile.writeln("ID: " + i);
        outputFile.writeln(" Contenido: " + tf.contents);
        outputFile.writeln(" Posición: [" + tf.left + ", " + tf.top + "]");
        outputFile.writeln(" Tamaño: " + tf.width + "x" + tf.height);
        try {
            var charAttr = tf.textRange.characterAttributes;
            outputFile.writeln(" Fuente: " + charAttr.textFont.name);
            outputFile.writeln(" Tamaño Fuente: " + charAttr.size + " pt");
            outputFile.writeln(" Justificación: " + tf.paragraphs[0].paragraphAttributes.justification);
        } catch (e) {
            outputFile.writeln(" Fuente/Rango: Error al leer");
        }
        outputFile.writeln("---");
    }

    outputFile.writeln("\n--- IMÁGENES (PLACED ITEMS) ---");
    for (var i = 0; i < doc.placedItems.length; i++) {
        var pi = doc.placedItems[i];
        outputFile.writeln("ID Image: " + i);
        outputFile.writeln(" Nombre: " + pi.name);
        outputFile.writeln(" Posición: [" + pi.left + ", " + pi.top + "]");
        outputFile.writeln(" Tamaño: " + pi.width + "x" + pi.height);
        try {
            outputFile.writeln(" Archivo: " + pi.file.fsName);
        } catch (e) {
            outputFile.writeln(" Archivo: Incrustado o no encontrado");
        }
        outputFile.writeln("---");
    }

    outputFile.writeln("\n--- GRUPOS (GROUP ITEMS) ---");
    for (var i = 0; i < doc.groupItems.length; i++) {
        var gi = doc.groupItems[i];
        outputFile.writeln("Grupo " + i + ": Pos [" + gi.left + ", " + gi.top + "] Contiene " + gi.pageItems.length + " items");
    }

    outputFile.close();
    alert("¡Diagnóstico completado! El informe se ha guardado en:\nc:\\Users\\janus\\Downloads\\19 marzo 2026\\reporte_illustrator.txt");

})();
