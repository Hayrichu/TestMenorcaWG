/**
 * Sistema de gestión de miembros para Menorca Wargames
 * Usa Google Sheets como base de datos
 */

// Nombre de la hoja donde están los datos
const SHEET_NAME = 'Miembros';

/**
 * Función para servir la interfaz web
 */
function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Menorca Wargames - Portal de Miembros')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Obtiene el email del usuario actual
 */
function getUserEmail() {
  return Session.getActiveUser().getEmail();
}

/**
 * Busca la información del miembro por email
 * @param {string} email - Email del usuario
 * @returns {Object} Información del miembro o null si no existe
 */
function getMemberInfo(email) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      throw new Error('No se encuentra la hoja "' + SHEET_NAME + '"');
    }
    
    const data = sheet.getDataRange().getValues();
    
    // La primera fila son los encabezados
    // Formato esperado: Nombre Completo | Email | Pagado hasta
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const memberEmail = String(row[1]).trim().toLowerCase();
      
      if (memberEmail === email.toLowerCase()) {
        const fechaPagadoHasta = row[2];
        return {
          nombre: row[0],
          email: row[1],
          pagadoHasta: fechaPagadoHasta ? formatDateMonthYear(fechaPagadoHasta) : 'No especificado',
          esActivo: isActiveMember(fechaPagadoHasta)
        };
      }
    }
    
    return null;
  } catch (error) {
    Logger.log('Error en getMemberInfo: ' + error.toString());
    throw error;
  }
}

/**
 * Determina si un miembro está activo según su fecha de pago
 * @param {Date|string} fechaPagadoHasta - Fecha hasta la que está pagado
 * @returns {boolean} True si está activo (fecha mayor o igual a hoy)
 */
function isActiveMember(fechaPagadoHasta) {
  if (!fechaPagadoHasta) return false;
  
  try {
    const fecha = new Date(fechaPagadoHasta);
    if (isNaN(fecha.getTime())) return false;
    
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    
    fecha.setHours(0, 0, 0, 0);
    
    return fecha >= hoy;
  } catch (e) {
    return false;
  }
}

/**
 * Formatea una fecha mostrando solo mes y año
 * @param {Date|string} fecha
 * @returns {string} Fecha formateada como "mes/año"
 */
function formatDateMonthYear(fecha) {
  if (!fecha) return 'No especificado';
  
  try {
    const date = new Date(fecha);
    if (isNaN(date.getTime())) return String(fecha);
    
    const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                   'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    
    const mes = meses[date.getMonth()];
    const year = date.getFullYear();
    
    return `${mes} ${year}`;
  } catch (e) {
    return String(fecha);
  }
}

/**
 * Función para inicializar la hoja de cálculo con datos de ejemplo
 * Solo ejecutar una vez para crear la estructura
 */
function inicializarHoja() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  
  // Si la hoja no existe, crearla
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  
  // Limpiar contenido existente
  sheet.clear();
  
  // Crear encabezados
  const headers = ['Nombre Completo', 'Email', 'Pagado hasta'];
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Formatear encabezados
  sheet.getRange(1, 1, 1, headers.length)
    .setBackground('#4285f4')
    .setFontColor('#ffffff')
    .setFontWeight('bold');
  
  // Datos de ejemplo
  const datosEjemplo = [
    ['Juan Pérez García', 'juan.perez@example.com', new Date('2026-12-31')],
    ['María López Martínez', 'maria.lopez@example.com', new Date('2026-06-30')],
    ['Pedro Sánchez Ruiz', 'pedro.sanchez@example.com', new Date('2026-01-31')]
  ];
  
  sheet.getRange(2, 1, datosEjemplo.length, datosEjemplo[0].length).setValues(datosEjemplo);
  
  // Ajustar ancho de columnas
  sheet.autoResizeColumns(1, headers.length);
  
  // Congelar la fila de encabezados
  sheet.setFrozenRows(1);
  
  Logger.log('Hoja inicializada correctamente');
  SpreadsheetApp.getUi().alert('¡Hoja inicializada! Puedes modificar los datos de ejemplo con los miembros reales.');
}
