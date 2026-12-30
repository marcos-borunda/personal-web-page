# Marcos Borunda

GitHub Actions publica la carpeta `dist/` en [marcosborunda.com](https://marcosborunda.com/) mediante GitHub Pages con cada actualización de `main`. Cloudflare administra el DNS. Los archivos de Sites corresponden al proyecto original.

## Edición y prueba

- Español en `dist/index.html` e inglés en `dist/en/index.html`. Mantén ambas versiones sincronizadas, incluidos títulos, enlaces, datos estructurados y textos para compartir.
- Los estilos y el código son compartidos. Actualiza el parámetro de versión en los dos HTML al cambiar estos recursos. Si cambia el número de contacto, actualiza el enlace de WhatsApp en ambos idiomas. La tarjeta toma el teléfono de ese enlace.
- Al agregar páginas, actualiza `dist/sitemap.xml` y los enlaces de idioma recíprocos.
- Ejecuta `python3 -m http.server 8000 --directory dist` desde la raíz y abre http://localhost:8000/ y http://localhost:8000/en/. No se requiere compilación.

## Medición

Cloudflare Web Analytics usa instalación manual en los dos HTML. No habilites a la vez la inyección automática.

Para Google Analytics 4, configura el identificador público del flujo web en `measurementId` en `dist/analytics.js`. La etiqueta solo se carga en el dominio principal con un identificador válido y tras la aceptación del visitante. El pie permite cambiar esa decisión.

- `click_whatsapp` mide la intención de abrir WhatsApp. No confirma mensajes enviados.
- `save_contact` registra el clic para descargar la tarjeta, no la importación.
- `click_hablemos` registra el acceso a contacto desde el encabezado principal.
- `language_change` incluye `target_language`.
- `view_service` se emite una vez por servicio por carga cuando al menos la mitad del título es visible. Incluye `service_name` (ai, automation, software).

Los cinco eventos llevan `page_language`. Para desglosar por parámetro, usa dimensiones personalizadas de evento en GA4. Comprueba los eventos en Tiempo real antes de marcar `click_whatsapp` como evento clave.
