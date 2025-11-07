#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import os
import re
from pathlib import Path

BASE = Path('.')

PAGES = [
    ('views/el-legado/index.php', 'index.html', 'legado'),
    ('views/el-legado/nuestras-cabanas.php', 'nuestras-cabanas/index.html', 'legado'),
    ('views/el-legado/legadito.php', 'nuestras-cabanas/legadito/index.html', 'legado'),
    ('views/el-legado/legado-01.php', 'nuestras-cabanas/legado-01/index.html', 'legado'),
    ('views/el-legado/legado-02.php', 'nuestras-cabanas/legado-02/index.html', 'legado'),
    ('views/el-legado/legado-03.php', 'nuestras-cabanas/legado-03/index.html', 'legado'),
    ('views/el-legado/legado-04.php', 'nuestras-cabanas/legado-04/index.html', 'legado'),
    ('views/el-legado/legado-05.php', 'nuestras-cabanas/legado-05/index.html', 'legado'),
    ('views/el-legado/legado-07.php', 'nuestras-cabanas/legado-07/index.html', 'legado'),
    ('views/el-legado/legado-08.php', 'nuestras-cabanas/legado-08/index.html', 'legado'),
    ('views/el-legado/actividades.php', 'actividades/index.html', 'legado'),
    ('views/el-legado/contacto.php', 'contacto/index.html', 'legado'),
    ('views/los-chanares/chanares.php', 'los-chanares/index.html', 'chanares'),
    ('views/los-chanares/nuestras-casas.php', 'los-chanares/nuestras-casas/index.html', 'chanares'),
    ('views/los-chanares/chanares-01.php', 'los-chanares/nuestras-casas/chanares-01/index.html', 'chanares'),
    ('views/los-chanares/chanares-02.php', 'los-chanares/nuestras-casas/chanares-02/index.html', 'chanares'),
    ('views/los-chanares/actividades-sr.php', 'los-chanares/actividades/index.html', 'chanares'),
]

def read(path):
    try:
        return open(BASE / path, 'r', encoding='utf-8').read()
    except:
        return ''

def clean_php(content):
    content = re.sub(r'<\?php\s*\$pagina\s*=\s*[\'"].*?[\'"]; ?\?>', '', content)
    content = re.sub(r'<\?php\s*\?>', '', content)
    content = re.sub(r'^\s*<\?php\s*$', '', content, flags=re.M)
    content = re.sub(r'^\s*\?>\s*$', '', content, flags=re.M)
    return content

def process(content, section):
    if section == 'legado':
        comps = {
            "<?php include 'header.php'; ?>": 'views/el-legado/header.php',
            "<?php include 'footer-legado.php'; ?>": 'views/el-legado/footer-legado.php',
            "<?php include 'whatsapp-button.php'; ?>": 'views/el-legado/whatsapp-button.php',
            "<?php include 'testimonios.php'; ?>": 'views/el-legado/testimonios.php',
            "<?php include 'galeria-general.php'; ?>": 'views/el-legado/galeria-general.php',
            "<?php include 'dispo-form.php'; ?>": 'views/el-legado/dispo-form.php',
        }
    else:
        comps = {
            "<?php include 'header-sr.php'; ?>": 'views/los-chanares/header-sr.php',
            "<?php include 'footer-casas.php'; ?>": 'views/los-chanares/footer-casas.php',
            "<?php include 'whatsapp-button-brown.php'; ?>": 'views/los-chanares/whatsapp-button-brown.php',
            "<?php include 'dispo-form-sr.php'; ?>": 'views/los-chanares/dispo-form-sr.php',
        }
    
    for tag, path in comps.items():
        comp = read(path)
        comp = clean_php(comp)
        content = content.replace(tag, comp)
    
    return clean_php(content)

print('🚀 Convirtiendo PHP a HTML...\n')

for src, dest, section in PAGES:
    print(f'📄 {src} → {dest}')
    content = read(src)
    if content:
        content = process(content, section)
        out = BASE / dest
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(content, encoding='utf-8')
        print(f'   ✅ OK')
    else:
        print(f'   ⚠️  No encontrado')

print('\n✨ ¡Listo! Archivos HTML generados')
print('\n�� Próximos pasos:')
print('   1. Actualizar formularios para Web3Forms')
print('   2. Probar localmente')
print('   3. Subir a Cloudflare Pages')
