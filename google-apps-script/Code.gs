/**
 * Backend de la encuesta "Bitácora de Género" usando Google Sheets como
 * base de datos. Pega este código en el editor de Apps Script de la
 * Google Sheet donde quieres recibir las respuestas (Extensiones > Apps
 * Script) y despliégalo como Web App (ver README.md del proyecto).
 *
 * Cada respuesta llega como POST con un JSON { answers, submittedAt }.
 * Este script agrega una fila por respuesta y crea automáticamente los
 * encabezados de columna la primera vez, o cuando aparece una pregunta
 * nueva que aún no tiene columna (así no hay que tocar este script si
 * más adelante se agregan o quitan preguntas en la encuesta).
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  var answers = data.answers || {};
  var submittedAt = data.submittedAt ? new Date(data.submittedAt) : new Date();

  var lastColumn = sheet.getLastColumn();
  var headers = sheet.getLastRow() === 0 || lastColumn === 0
    ? []
    : sheet.getRange(1, 1, 1, lastColumn).getValues()[0].filter(String);

  if (headers.length === 0) {
    headers = ['submittedAt'].concat(Object.keys(answers));
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  } else {
    var newKeys = Object.keys(answers).filter(function (key) {
      return headers.indexOf(key) === -1;
    });
    if (newKeys.length > 0) {
      headers = headers.concat(newKeys);
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }
  }

  var row = headers.map(function (header) {
    if (header === 'submittedAt') return submittedAt;
    return Object.prototype.hasOwnProperty.call(answers, header) ? answers[header] : '';
  });
  sheet.appendRow(row);

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}
