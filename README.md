# La Vall × Shariani

Sitio web oficial de la colaboración educativa entre el colegio La Vall (Barcelona) y Shariani Primary School (Kenia).

## 🚀 Despliegue y Ejecución

Este es un proyecto [Next.js](https://nextjs.org) 15 configurado con Tailwind CSS v4.

### Instalación

```bash
npm install
```

### Entorno de desarrollo

Para iniciar el servidor local en `http://localhost:3000`:

```bash
npm run dev
```

### Compilación para producción

Para crear una versión optimizada de producción y ejecutarla:

```bash
npm run build
npm run start
```

## 📸 Gestión de Imágenes y Placeholders

El proyecto se entrega con un sistema robusto de placeholders en formato SVG. **No elimines los archivos `.svg` de `public/images/placeholders/`.**

Cuando recibas las fotografías finales reales:

1. Coloca la fotografía (ej. `mi-foto.jpg`) en la carpeta `public/images/`.
2. Edita el archivo `src/data/images.ts`.
3. Modifica únicamente la propiedad `src` del registro correspondiente (ej. `src: '/images/mi-foto.jpg'`).
4. Deja intacto `placeholderSrc`. Si la imagen real falla, el sistema usará automáticamente el placeholder como respaldo.

Consulta `public/images/README.md` para el listado completo de imágenes necesarias, tamaños recomendados y consideraciones legales/de salvaguardia.

## 🔗 Configuración

- **Donaciones:** el código Bizum y los enlaces de Teaming e iHelp están en `src/data/donationConfig.ts`.
- **Variables de entorno en Vercel (Production):**

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://www.shariani-lavall.org` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | Envío del formulario por SMTP |
| `RESEND_API_KEY`, `RESEND_FROM` | Alternativa a SMTP |
| `CONTACT_RECIPIENT_EMAIL` | Destinatario del formulario |

Sin SMTP ni Resend, el formulario de contacto responde con un error en producción (503).

## 🎨 Arquitectura y Diseño

- **Framework:** Next.js 15 (App Router).
- **Estilos:** Tailwind CSS v4 (CSS-first, `@theme` integrado en `globals.css`).
- **Tipografía:** *Familjen Grotesk* para titulares, *Manrope* para el cuerpo y componentes.
- **Componentes:** Totalmente responsivos (mobile-first), accesibles (gestión de `focus-visible`, soporte teclado `Escape` en menú móvil) y respetuosos con las preferencias de reducción de movimiento (`prefers-reduced-motion`).
- **Arquitectura UI:** Modularizada en `src/components/sections/` y `src/components/layout/`.
