<div align="center">

<img src="docs/readme/landing-alpine.png" alt="Portada de Gardencode: jardín alpino en pixel art con el título Flores que nunca se marchitan" width="100%" />

# Gardencode

**Flores que nunca se marchitan.**
Un jardín botánico digital en pixel art donde eliges una flor, le dedicas una canción y guardas tus palabras en un enlace que cobra vida cuando la otra persona lo abre.

[![Abrir Gardencode](https://img.shields.io/badge/Abrir_Gardencode-gardencode.vercel.app-13141A?style=for-the-badge)](https://gardencode.vercel.app)

![Vanilla JS](https://img.shields.io/badge/Vanilla_JS-sin_frameworks-F9FAFC?style=flat-square&labelColor=13141A)
![Canvas](https://img.shields.io/badge/Canvas_2D-60_fps-F98652?style=flat-square&labelColor=13141A)
![Vercel](https://img.shields.io/badge/Vercel-deploy_autom%C3%A1tico-13141A?style=flat-square&logo=vercel)
![Redis](https://img.shields.io/badge/Upstash_Redis-enlaces_cortos-E63950?style=flat-square&labelColor=13141A)
![Idiomas](https://img.shields.io/badge/ES_%2F_EN-biling%C3%BCe-B996FC?style=flat-square&labelColor=13141A)
![Dependencias](https://img.shields.io/badge/dependencias-0-9EEB26?style=flat-square&labelColor=13141A)

</div>

---

## Qué es

Gardencode es un regalo romántico hecho con código. Todo se dibuja en vivo sobre un lienzo de celdas, como si fuera arte ASCII con color: las flores crecen, se mecen con el viento y reaccionan al mouse o al dedo.

1. **Eliges** una de las 19 flores o armas un ramo de hasta 3.
2. **Escribes** tu carta, con firma, fecha y, si quieres, unas coordenadas especiales.
3. **Le dedicas** una canción de YouTube.
4. **Sellas** el regalo, con clave o con fecha de apertura si quieres, y lo envías como enlace corto.
5. Quien lo recibe ve crecer su flor, escucha la canción y abre la carta.

---

## Tres jardines en la portada

La pantalla principal pasa sola entre tres escenas, con un fundido suave cada 12 segundos.

<table>
  <tr>
    <td width="33%"><img src="docs/readme/landing-alpine.png" alt="Escena alpina con montañas nevadas, lago y prado de flores" /></td>
    <td width="33%"><img src="docs/readme/landing-hills.png" alt="Escena de colinas verdes con cipreses, nubes y campo de amapolas" /></td>
    <td width="33%"><img src="docs/readme/landing-pond.png" alt="Escena de estanque con sauce, tulipanes de colores y patitos" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Prado alpino</b><br/>montañas, lago y abejas</sub></td>
    <td align="center"><sub><b>Colinas de amapolas</b><br/>cipreses y cúmulos</sub></td>
    <td align="center"><sub><b>Estanque de tulipanes</b><br/>reflejos y patitos</sub></td>
  </tr>
</table>

---

## El Studio

<img src="docs/readme/studio-desktop.png" alt="Studio de Gardencode con la flor de cerezo y el catálogo de 20 especies" width="100%" />

En el Studio eliges la flor, escribes la carta y preparas el sello en tres pestañas: **01 Flora**, **02 Carta** y **03 Audio y sello**.

### Transformación en vivo

Al cambiar de flor, la anterior no desaparece: sus píxeles giran, cambian de color y se reacomodan hasta formar la nueva.

<img src="docs/readme/morph.png" alt="Secuencia de seis fotogramas: una rosa se deshace en píxeles que forman un girasol" width="100%" />

---

## El catálogo botánico

Cada flor tiene su propio dibujo procedural, su paleta y su animación de crecimiento.

<img src="docs/readme/catalog.png" alt="Cuadrícula con las 19 flores y el ramo mixto en pixel art" width="100%" />

<p align="center">
<img src="https://img.shields.io/badge/-Rosa-F46878?style=flat-square" alt="Rosa" />
<img src="https://img.shields.io/badge/-Tulip%C3%A1n-F76E56?style=flat-square" alt="Tulipán" />
<img src="https://img.shields.io/badge/-Cala-F5C428?style=flat-square" alt="Cala" />
<img src="https://img.shields.io/badge/-Magnolia-E889AD?style=flat-square" alt="Magnolia" />
<img src="https://img.shields.io/badge/-Plumeria-FFA62B?style=flat-square" alt="Plumeria" />
<img src="https://img.shields.io/badge/-Delfinio-7B8BFF?style=flat-square" alt="Delfinio" />
<img src="https://img.shields.io/badge/-Ave_del_Para%C3%ADso-FF7D2E?style=flat-square" alt="Ave del Paraíso" />
<img src="https://img.shields.io/badge/-Jacinto_de_Agua-9A6BFF?style=flat-square" alt="Jacinto de Agua" />
<img src="https://img.shields.io/badge/-Hibisco-E33873?style=flat-square" alt="Hibisco" />
<img src="https://img.shields.io/badge/-Flor_de_Amancaes-FFC81F?style=flat-square" alt="Flor de Amancaes" />
<br/>
<img src="https://img.shields.io/badge/-Nen%C3%BAfar_Azul-6C8EF0?style=flat-square" alt="Nenúfar Azul" />
<img src="https://img.shields.io/badge/-Orqu%C3%ADdea_Azul-5B3FD0?style=flat-square" alt="Orquídea Azul" />
<img src="https://img.shields.io/badge/-Flor_de_Cerezo-F7A8C2?style=flat-square" alt="Flor de Cerezo" />
<img src="https://img.shields.io/badge/-Lirio_Oriental-E8457E?style=flat-square" alt="Lirio Oriental" />
<img src="https://img.shields.io/badge/-Cantuta-E0245E?style=flat-square" alt="Cantuta" />
<img src="https://img.shields.io/badge/-Margarita-FFB81C?style=flat-square" alt="Margarita" />
<img src="https://img.shields.io/badge/-Girasol-FFB300?style=flat-square" alt="Girasol" />
<img src="https://img.shields.io/badge/-Petunia-E5197E?style=flat-square" alt="Petunia" />
<img src="https://img.shields.io/badge/-Alpinia_Rosa-F47BA0?style=flat-square" alt="Alpinia Rosa" />
<img src="https://img.shields.io/badge/-Ramo_Mixto-A3F024?style=flat-square" alt="Ramo Mixto" />
</p>

La rosa también tiene variante **negra**, y hay dos paletas para todo el jardín: **Botanical Natural** y **Lavender & Coral**.

---

## Lo que ve quien recibe el regalo

<table>
  <tr>
    <td width="50%"><img src="docs/readme/gift-desktop.png" alt="Regalo abierto: un girasol crece en pantalla con el aviso Mensaje guardado" /></td>
    <td width="50%"><img src="docs/readme/letter-desktop.png" alt="Carta abierta con saludo, mensaje y firma" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>La flor crece</b> y suena la canción, suave, al 20%</sub></td>
    <td align="center"><sub><b>La carta se abre</b> y la música baja un poco para leer</sub></td>
  </tr>
</table>

- 🔒 **Carta con clave**: sin el PIN, el texto de la carta ni siquiera viaja legible en el enlace.
- ⏳ **Cápsula de tiempo**: la carta puede quedar cerrada hasta una fecha.
- 📍 **Coordenadas especiales**: se tocan y abren el lugar en Google Maps.
- 🎵 **Canción de YouTube**: empieza sola al abrir el regalo (o con el primer toque, si el navegador lo exige).
- ↗ **Compartir**: subir a una historia de Instagram, o descargar en PNG, en video o como wallpaper HD.

---

## En el celular

<table>
  <tr>
    <td width="25%"><img src="docs/readme/mobile-landing.png" alt="Portada en celular con el estanque de tulipanes" /></td>
    <td width="25%"><img src="docs/readme/mobile-studio.png" alt="Studio en celular con la orquídea y el catálogo" /></td>
    <td width="25%"><img src="docs/readme/mobile-letter.png" alt="Carta abierta en celular" /></td>
    <td width="25%"><img src="docs/readme/mobile-share.png" alt="Panel para compartir en celular con Story, PNG, video y wallpaper" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Portada</sub></td>
    <td align="center"><sub>Studio</sub></td>
    <td align="center"><sub>Carta</sub></td>
    <td align="center"><sub>Compartir</sub></td>
  </tr>
</table>

Las descargas van a la galería: en iPhone por la opción **Guardar** del menú Compartir del sistema, y en Android al álbum **Descargas**.

---

## Cómo viaja un regalo

```mermaid
sequenceDiagram
    autonumber
    actor A as Quien regala
    participant S as Studio (navegador)
    participant API as /api/shorten
    participant R as Upstash Redis
    participant O as Enlace /c/:id
    actor B as Quien recibe

    A->>S: Elige flor, escribe la carta, pone canción
    S->>S: Empaqueta y comprime el regalo (LZ-String)<br/>y lo sella con la clave si la hay
    S->>API: POST con el regalo comprimido
    API->>R: Guarda 1 año con un id corto
    API-->>S: gardencode.vercel.app/c/xxxxxx
    A->>B: Envía el enlace por WhatsApp, Instagram…
    B->>O: Abre el enlace
    O->>R: Busca el id
    O-->>B: Página con vista previa propia y el regalo dentro
    B->>B: La flor crece, suena la canción, se abre la carta
```

Si Redis no está disponible o se supera el límite diario, el enlace se crea igual en el propio dominio (`/?b=…`), sin acortadores externos.

---

## Arquitectura

```mermaid
flowchart LR
    subgraph Navegador
      HTML[index.html] --> APP[app.js<br/>estado · Studio · audio · compartir]
      APP --> ENG[flora-engine.js<br/>motor de celdas a 60 fps]
      ENG --> CV[(Canvas 2D)]
      APP --> YT[YouTube IFrame API]
    end
    subgraph Vercel
      SH[api/shorten.mjs] --> ST[api/_store.mjs]
      OP[api/open.mjs] --> ST
    end
    ST --> RD[(Upstash Redis)]
    APP -- crear enlace --> SH
    LINK(["/c/:id"]) --> OP
```

| Archivo | Qué hace |
|---|---|
| `index.html` | Estructura de la página, Studio, carta y modales |
| `styles.css` | Estética (fondo `#F9FAFC`, Familjen Grotesk, Literata, IBM Plex Mono) |
| `app.js` | Estado del regalo, Studio, enlaces, sellado con clave, audio de YouTube y exportaciones |
| `flora-engine.js` | Motor generativo: 19 especies, escenas de la portada, transformación entre flores e imágenes para compartir |
| `api/shorten.mjs` | Crea el enlace corto (1 año, 20 al día por conexión) |
| `api/open.mjs` | Sirve `/c/:id` con su vista previa para WhatsApp y el regalo dentro |
| `api/_store.mjs` | Conexión a Upstash Redis por REST, sin dependencias |
| `legal.html` | Privacidad y términos (ES / EN) |
| `fonts/` | Fuentes alojadas en el propio sitio |

---

## Privacidad y seguridad

- Sin cuentas, sin cookies propias y sin analítica.
- Fuentes propias: la página no hace peticiones a Google Fonts.
- Política de seguridad de contenido (CSP) estricta, sin scripts en línea.
- Para frenar abusos se guarda solo una huella cifrada de la conexión durante 24 horas, nunca la IP.
- Los enlaces cortos se borran solos al año.

---

## Ejecutarlo en local

No hay build ni dependencias. Para la página basta un servidor estático:

```bash
npx serve .
```

Para probar también los enlaces cortos, usa la CLI de Vercel con una base Upstash Redis conectada:

```bash
npx vercel dev
```

Las variables de entorno se detectan solas: `KV_REST_API_URL` / `KV_REST_API_TOKEN` (las crea la integración de Upstash en Vercel) o `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`. Sin ellas, la app funciona igual con enlaces largos del propio dominio.

Cada `git push` a `main` se publica automáticamente en Vercel.

---

<div align="center">

<sub>Hecho con cariño por <a href="https://www.onilabs.site/">Onilabs</a> · Gardencode</sub>

</div>
