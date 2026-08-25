# 🎄 Cartas de Navidad

Aplicación web para regalar cartas de Navidad personalizadas: cada persona ingresa su nombre y
una "respuesta secreta" (contraseña) para desbloquear su propia carta, con fotos y mensajes
escritos a mano para cada uno.

> 🔒 **Repo privado.** Este proyecto contiene mensajes y fotos personales de familia. Ver la
> sección [Privacidad](#privacidad) más abajo.

## Tecnologías

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** + componentes de [shadcn/ui](https://ui.shadcn.com/)
- **Upstash Redis** (Vercel KV) para guardar las cartas, con las contraseñas **hasheadas** con
  bcrypt — nunca en texto plano

## Cómo funciona

- `components/access-form.tsx`: formulario de nombre + contraseña. Llama a un **server action**
  (`lib/cartas-actions.ts`) que valida contra Redis en el servidor.
- El navegador **nunca** recibe la lista completa de cartas ni ninguna contraseña — solo la
  carta correspondiente, y solo después de acertar. (Antes, el formulario importaba todas las
  cartas y contraseñas directo en un componente de cliente, así que quedaban visibles para
  cualquiera en el código fuente del navegador; esto ya está corregido.)
- `app/carta/page.tsx`: muestra la carta desbloqueada (guardada en `sessionStorage` del
  navegador, se borra al volver al inicio).

## Configuración

1. Instalar dependencias:

   ```bash
   npm install
   ```

2. Crear una base de datos Redis (gratis) en [Vercel KV](https://vercel.com/docs/storage/vercel-kv)
   o [Upstash](https://upstash.com/), y copiar las credenciales a `.env.local`:

   ```bash
   KV_REST_API_URL=...
   KV_REST_API_TOKEN=...
   ```

3. Poner el contenido de las cartas en `data/cartas-seed.json` (ese archivo está ignorado por
   git — nunca se sube al repo). Formato:

   ```json
   [
     {
       "nombre": "Nombre",
       "password": "respuesta-secreta",
       "carta": {
         "paragraphs": [{ "text": "...", "images": ["/foto.png"] }]
       }
     }
   ]
   ```

4. Migrar las cartas a Redis (hashea las contraseñas automáticamente):

   ```bash
   npm run seed
   ```

5. Correr la app:

   ```bash
   npm run dev
   ```

## Privacidad

Este repo debe estar **privado** en GitHub — contiene fotos y mensajes personales de familia.
Para verificar o cambiar la visibilidad:

1. Andá a `https://github.com/Kattysirel/cartas-navidad/settings`.
2. Al final de la página, en "Danger Zone", click en **Change visibility** → **Make private**.

## Capturas

![Vista previa](https://github.com/user-attachments/assets/f161fafd-6140-4f0d-aa51-ff2867868d51)

Demo (si sigue desplegada): https://cartas-navidad.vercel.app/
