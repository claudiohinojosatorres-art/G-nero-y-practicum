/**
 * Envía cada respuesta a la Google Sheet configurada como backend (ver
 * README.md para cómo crearla). Usa mode: 'no-cors' porque el Apps Script
 * Web App no necesita devolver una respuesta legible: solo nos interesa que
 * la petición llegue al servidor y quede guardada en la planilla.
 */
export async function submitToSheet(answers: Record<string, string>): Promise<void> {
  const webhookUrl = import.meta.env.VITE_SHEETS_WEBHOOK_URL

  if (!webhookUrl) {
    console.warn('VITE_SHEETS_WEBHOOK_URL no está configurada: la respuesta solo quedó guardada localmente.')
    return
  }

  await fetch(webhookUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ answers, submittedAt: new Date().toISOString() }),
  })
}
