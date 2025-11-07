#!/bin/bash

echo "🚀 Convirtiendo PHP a HTML estático..."

# Función para procesar un archivo
convert_file() {
    local src=$1
    local dest=$2
    local section=$3
    
    echo "📄 Procesando: $src -> $dest"
    
    # Leer archivo fuente
    content=$(cat "$src")
    
    # Reemplazar includes según la sección
    if [ "$section" = "legado" ]; then
        content=$(echo "$content" | sed "s|<?php include 'header.php'; ?>|$(cat views/el-legado/header.php | sed '/<?php/d' | sed '/^?>$/d')|g")
        content=$(echo "$content" | sed "s|<?php include 'footer-legado.php'; ?>|$(cat views/el-legado/footer-legado.php | sed '/<?php/d' | sed '/^?>$/d')|g")
        content=$(echo "$content" | sed "s|<?php include 'whatsapp-button.php'; ?>|$(cat views/el-legado/whatsapp-button.php | sed '/<?php/d' | sed '/^?>$/d')|g")
        content=$(echo "$content" | sed "s|<?php include 'testimonios.php'; ?>|$(cat views/el-legado/testimonios.php | sed '/<?php/d' | sed '/^?>$/d')|g")
        content=$(echo "$content" | sed "s|<?php include 'galeria-general.php'; ?>|$(cat views/el-legado/galeria-general.php | sed '/<?php/d' | sed '/^?>$/d')|g")
        content=$(echo "$content" | sed "s|<?php include 'dispo-form.php'; ?>|$(cat views/el-legado/dispo-form.php | sed '/<?php/d' | sed '/^?>$/d')|g")
    else
        content=$(echo "$content" | sed "s|<?php include 'header-sr.php'; ?>|$(cat views/los-chanares/header-sr.php | sed '/<?php/d' | sed '/^?>$/d')|g")
        content=$(echo "$content" | sed "s|<?php include 'footer-casas.php'; ?>|$(cat views/los-chanares/footer-casas.php | sed '/<?php/d' | sed '/^?>$/d')|g")
        content=$(echo "$content" | sed "s|<?php include 'whatsapp-button-brown.php'; ?>|$(cat views/los-chanares/whatsapp-button-brown.php | sed '/<?php/d' | sed '/^?>$/d')|g")
        content=$(echo "$content" | sed "s|<?php include 'dispo-form-sr.php'; ?>|$(cat views/los-chanares/dispo-form-sr.php | sed '/<?php/d' | sed '/^?>$/d')|g")
    fi
    
    # Eliminar tags PHP vacíos
    content=$(echo "$content" | sed '/^<?php$/d' | sed '/^?>$/d' | sed "s|<?php \$pagina = '.*'; ?>||g")
    
    # Escribir archivo destino
    echo "$content" > "$dest"
    echo "   ✅ Generado: $dest"
}

# El Legado
convert_file "views/el-legado/index.php" "index.html" "legado"
convert_file "views/el-legado/nuestras-cabanas.php" "nuestras-cabanas/index.html" "legado"
convert_file "views/el-legado/legadito.php" "nuestras-cabanas/legadito/index.html" "legado"
convert_file "views/el-legado/legado-01.php" "nuestras-cabanas/legado-01/index.html" "legado"
convert_file "views/el-legado/legado-02.php" "nuestras-cabanas/legado-02/index.html" "legado"
convert_file "views/el-legado/legado-03.php" "nuestras-cabanas/legado-03/index.html" "legado"
convert_file "views/el-legado/legado-04.php" "nuestras-cabanas/legado-04/index.html" "legado"
convert_file "views/el-legado/legado-05.php" "nuestras-cabanas/legado-05/index.html" "legado"
convert_file "views/el-legado/legado-07.php" "nuestras-cabanas/legado-07/index.html" "legado"
convert_file "views/el-legado/legado-08.php" "nuestras-cabanas/legado-08/index.html" "legado"
convert_file "views/el-legado/actividades.php" "actividades/index.html" "legado"
convert_file "views/el-legado/contacto.php" "contacto/index.html" "legado"

# Los Chañares
convert_file "views/los-chanares/chanares.php" "los-chanares/index.html" "chanares"
convert_file "views/los-chanares/nuestras-casas.php" "los-chanares/nuestras-casas/index.html" "chanares"
convert_file "views/los-chanares/chanares-01.php" "los-chanares/nuestras-casas/chanares-01/index.html" "chanares"
convert_file "views/los-chanares/chanares-02.php" "los-chanares/nuestras-casas/chanares-02/index.html" "chanares"
convert_file "views/los-chanares/actividades-sr.php" "los-chanares/actividades/index.html" "chanares"

echo ""
echo "✨ Conversión completada!"
echo "📝 Próximos pasos:"
echo "   1. Revisar archivos HTML generados"
echo "   2. Actualizar formularios para Web3Forms"
echo "   3. Probar localmente"
echo "   4. Subir a Cloudflare Pages"
