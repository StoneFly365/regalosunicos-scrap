# Regalos Únicos Scrap

Web escaparate de [@regalosunicos_scrap](https://www.instagram.com/regalosunicos_scrap/). Es HTML, CSS y un poco de JavaScript. No hay que instalar ni compilar nada.

## Archivos

| Archivo | Qué contiene |
|---|---|
| `index.html` | La página principal con todos los textos |
| `aviso-legal.html`, `privacidad.html` | Páginas legales |
| `assets/css/styles.css` | Colores, tipografías y diseño (los colores están arriba, en `:root`) |
| `assets/js/main.js` | El visor de fotos de la galería |
| `assets/img/` | Fotos: `regalosunicos_NN.jpg` (respaldo), `.webp` (640 px) y `-400.webp` (miniatura) |
| `assets/favicon.svg` | Icono de la pestaña |

## Ver la web en tu ordenador

```sh
python3 -m http.server 8000
```

Abre http://localhost:8000.

## Cambiar el número de WhatsApp y el email

El número aparece en varios sitios. Busca y reemplaza en todos los archivos:

- `NUMERO_WHATSAPP` por el número con prefijo de país, sin `+` ni espacios. Ejemplo: `34600111222`.
- `EMAIL_CONTACTO` por el email. Ejemplo: `hola@ejemplo.com`.

En VS Code: `Cmd+Shift+H` (Mac) o `Ctrl+Shift+H` (Windows), escribe el texto, el valor nuevo y pulsa "Reemplazar todo".

El mensaje que llega por WhatsApp está en el enlace, después de `?text=`. Está codificado para URL: `%20` es un espacio y `%2C` una coma. Para cambiarlo, escribe tu frase en https://www.urlencoder.org/ y pega el resultado.

## Cambiar textos

Todos los textos están en `index.html`, en el mismo orden en que se ven en la web. Cambia solo lo que hay entre las etiquetas (`<p>…</p>`, `<h2>…</h2>`), no las etiquetas.

- La historia de "Sobre mí" tiene un comentario `<!-- TODO (Adriana) -->` justo encima.
- Busca `[` para encontrar los datos que faltan (plazos, envíos, datos legales).
- La descripción que sale en Google está en `<meta name="description">`, al principio del archivo.

## Cambiar o añadir fotos

1. Prepara la foto en JPG, de 640 px de ancho o más (máximo 1200 px).
2. Crea las versiones WebP. Con [cwebp](https://developers.google.com/speed/webp/download):
   ```sh
   cwebp -q 75 -resize 640 0 foto.jpg -o assets/img/regalosunicos_13.webp
   cwebp -q 75 -resize 400 0 foto.jpg -o assets/img/regalosunicos_13-400.webp
   cp foto.jpg assets/img/regalosunicos_13.jpg
   ```
   Sin terminal, sirve https://squoosh.app (formato WebP, calidad 75).
3. En `index.html`, copia una línea `<li>` de la galería, cambia el número de foto en todas las rutas, el `alt` (qué se ve en la foto, para quien no puede verla), el pie de foto y `width`/`height` con las medidas reales del JPG.

Para cambiar la foto de "Sobre mí" (ahora es la 05), cambia las rutas dentro de la sección `id="sobre-mi"`.

## Publicar

La web está en GitHub Pages: cada cambio que se sube a la rama `main` se publica solo en un minuto o dos.

Si cambia la dirección de la web (por ejemplo, con un dominio propio), actualiza `https://stonefly365.github.io/regalosunicos-scrap/` en `index.html` (canonical, Open Graph y JSON-LD).
