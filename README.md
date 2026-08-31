# Género y Practicum — Encuesta de investigación

Aplicación web para administrar una encuesta sobre **perspectiva de género en
el practicum de la formación docente**, pensada para compartirse por link con
participantes y centralizar sus respuestas en una Google Sheet propia.

## Cómo funciona

- La persona participante responde la encuesta en `/`.
- Al enviar, cada respuesta se manda a una **Google Sheet** tuya (a través de
  un Google Apps Script Web App que actúa como backend gratuito) y además
  queda guardada en el **almacenamiento local del navegador** (`localStorage`)
  como respaldo.
- El botón **"Panel de investigador/a"** (esquina inferior derecha) muestra
  las respuestas guardadas localmente en ese navegador y permite exportarlas
  a CSV/JSON — útil como respaldo o si administras la encuesta tú misma/o en
  un solo dispositivo. La fuente principal de datos, sin embargo, es la
  Google Sheet.

Si no configuras la Google Sheet (ver más abajo), la app sigue funcionando
igual, pero las respuestas solo quedan guardadas localmente en el navegador
de quien responde — no llegan a ti.

## Recibir las respuestas en una Google Sheet

1. **Crea una Google Sheet nueva** (sheets.new) — puedes llamarla, por
   ejemplo, "Respuestas — Género y Practicum".
2. Ve a **Extensiones > Apps Script**.
3. Borra el contenido de `Code.gs` y pega el contenido de
   [`google-apps-script/Code.gs`](google-apps-script/Code.gs) de este repo.
4. Guarda el proyecto (ícono de disquete).
5. Click en **Implementar > Nueva implementación**.
   - Tipo: **Aplicación web**.
   - Ejecutar como: **Yo (tu cuenta)**.
   - Quién tiene acceso: **Cualquier usuario**.
6. Click en **Implementar**, autoriza los permisos que pida Google (es tu
   propio script, sobre tu propia planilla), y copia la **URL de la
   aplicación web** que te entrega (termina en `/exec`).
7. Esa URL es tu `VITE_SHEETS_WEBHOOK_URL` — pégala donde corresponda:
   - En desarrollo local: en un archivo `.env` (copia `.env.example`).
   - En Vercel: como variable de entorno del proyecto (ver siguiente
     sección).

Cada vez que alguien responda la encuesta, aparecerá como una fila nueva en
tu Google Sheet. Para obtener el CSV, en la Sheet: **Archivo > Descargar >
Valores separados por comas (.csv)**.

> Si más adelante agregas, quitas o cambias el `id` de alguna pregunta en
> `src/data/survey.ts`, no necesitas tocar el script: agrega las columnas
> nuevas automáticamente en la Sheet.

## Publicar el sitio en Vercel

1. Sube este repo a GitHub si aún no lo está (ya lo está, en la rama
   `claude/research-project-app-s6gvld`).
2. Entra a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de
   GitHub.
3. **Add New… > Project**, elige este repositorio.
4. Framework preset: Vercel detecta **Vite** automáticamente. No cambies nada
   más en build/output.
5. En **Environment Variables**, agrega:
   - `VITE_SHEETS_WEBHOOK_URL` = la URL que copiaste del Apps Script.
6. Click en **Deploy**. En un par de minutos tendrás un link público (ej.
   `genero-practicum.vercel.app`) que puedes compartir con tus estudiantes.
7. Si más adelante cambias el código y haces push a la rama conectada,
   Vercel vuelve a publicar automáticamente.

## Desarrollo local

```bash
cp .env.example .env   # y pega ahí tu VITE_SHEETS_WEBHOOK_URL
npm install
npm run dev
```

## Build de producción

```bash
npm run build
npm run preview
```

## Editar las preguntas

Todas las preguntas están definidas en [`src/data/survey.ts`](src/data/survey.ts):
cada pregunta tiene un `id`, una `sección`, un `type` (`text`, `email`,
`number`, `textarea`, `single`, `likert`, `yesno`) y sus `options` cuando
aplica. Para agregar, quitar o modificar preguntas basta con editar ese
archivo.

## Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Google Sheets + Apps Script como backend de almacenamiento
