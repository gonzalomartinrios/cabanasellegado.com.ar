# Cabañas El Legado - HTML Estático para CF Pages

## Conversión PHP a HTML Estático

Este proyecto necesita convertirse de PHP a HTML estático para Cloudflare Pages.

### Páginas a Convertir (18 total)

**El Legado (13):**
- index.html
- nuestras-cabanas/index.html
- nuestras-cabanas/legadito/index.html
- nuestras-cabanas/legado-01 a legado-08/index.html (8 páginas)
- actividades/index.html
- contacto/index.html

**Los Chañares (5):**
- los-chanares/index.html
- los-chanares/nuestras-casas/index.html
- los-chanares/nuestras-casas/chanares-01/index.html
- los-chanares/nuestras-casas/chanares-02/index.html
- los-chanares/actividades/index.html

### Proceso

1. Reemplazar includes PHP con HTML directo
2. Eliminar tags PHP
3. Actualizar formularios para usar Cloudflare Worker
4. Crear archivo _redirects

Ver CONVERSION-GUIDE.md para detalles completos.
