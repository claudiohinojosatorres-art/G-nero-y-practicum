# Género y Practicum — Encuesta de investigación

Aplicación web (solo frontend, sin backend) para administrar una encuesta sobre
**perspectiva de género en el practicum de la formación docente**, y exportar
las respuestas para su análisis.

## Cómo funciona

- La persona participante responde la encuesta en `/`.
- Cada respuesta se guarda en el **almacenamiento local del navegador**
  (`localStorage`) del dispositivo donde se completa la encuesta — no se envía
  a ningún servidor.
- El botón **"Panel de investigador/a"** (esquina inferior derecha) muestra
  todas las respuestas guardadas en ese navegador y permite:
  - Exportarlas como **CSV** (para abrir en Excel/Sheets/SPSS/R).
  - Exportarlas como **JSON**.
  - Borrarlas una vez exportadas.

> **Importante:** como no hay backend, las respuestas quedan únicamente en el
> navegador donde se llenó cada encuesta. Este modelo funciona bien si:
> - una sola persona administra la encuesta en un dispositivo (ej. tablet/PC)
>   y varios participantes responden uno tras otro, exportando al final; o
> - cada participante exporta su propia respuesta (JSON) y te la envía.
>
> Si más adelante necesitas centralizar respuestas de muchos dispositivos
> distintos automáticamente, se necesitará agregar un backend/base de datos.

## Desarrollo

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
npm run preview
```

El resultado queda en `dist/` y puede desplegarse en cualquier hosting
estático (Netlify, Vercel, GitHub Pages, etc.).

## Editar las preguntas

Todas las preguntas están definidas en [`src/data/survey.ts`](src/data/survey.ts):
cada pregunta tiene un `id`, una `sección`, un `type` (`text`, `number`,
`textarea`, `single`, `likert`, `yesno`) y sus `options` cuando aplica. Para
agregar, quitar o modificar preguntas basta con editar ese archivo.

## Stack

- React + TypeScript
- Vite
- Tailwind CSS
