# 🎲 Menorca Wargames - Portal de Miembros

Sistema de gestión de miembros para la asociación Menorca Wargames usando Google Sheets y Google Apps Script.

## 🎯 Características

- ✅ **100% Gratuito**: Usa Google Sheets y Google Apps Script (sin costes)
- 🔐 **Login con Google**: No necesitas gestionar autenticación
- 📊 **Base de datos simple**: Todo en un Google Sheet
- 🌐 **Acceso web**: Los miembros acceden desde cualquier navegador
- 📱 **Responsive**: Funciona en móviles y tablets

## 📋 Requisitos

- Una cuenta de Google (Gmail)
- Acceso a Google Drive y Google Sheets

## 🚀 Instalación Paso a Paso

### 1. Crear el Google Sheet

1. Ve a [Google Sheets](https://sheets.google.com)
2. Crea una nueva hoja de cálculo
3. Ponle nombre: **"Menorca Wargames - Miembros"**

### 2. Abrir el Editor de Apps Script

1. En el Google Sheet, ve al menú: **Extensiones → Apps Script**
2. Se abrirá una nueva pestaña con el editor de código
3. Verás un archivo llamado `Code.gs` con algo de código

### 3. Copiar el código del backend

1. **Borra** todo el contenido del archivo `Code.gs`
2. Abre el archivo `Code.gs` de este proyecto
3. **Copia todo** el contenido y pégalo en el editor de Google Apps Script
4. Haz clic en el **icono del disquete** 💾 para guardar

### 4. Crear el archivo HTML

1. En el editor de Apps Script, haz clic en el botón **+** junto a "Archivos"
2. Selecciona **HTML**
3. Ponle nombre: **`Index`** (sin extensión)
4. Borra el contenido que viene por defecto
5. Abre el archivo `Index.html` de este proyecto
6. **Copia todo** el contenido y pégalo en el archivo HTML
7. Guarda con el icono del disquete 💾

### 5. Inicializar la hoja de datos

1. En el editor de Apps Script, selecciona la función `inicializarHoja` del menú desplegable
2. Haz clic en el botón **Ejecutar** (▶️)
3. La primera vez te pedirá permisos:
   - Haz clic en **"Revisar permisos"**
   - Selecciona tu cuenta de Google
   - Haz clic en **"Avanzado"** → **"Ir a [nombre del proyecto] (no seguro)"**
   - Haz clic en **"Permitir"**
4. Vuelve a hacer clic en **Ejecutar** (▶️)
5. Verás una alerta: "¡Hoja inicializada!"
6. Vuelve a tu Google Sheet y verás que se ha creado una hoja llamada **"Miembros"** con datos de ejemplo

### 6. Desplegar como Web App

1. En el editor de Apps Script, haz clic en el botón **"Implementar"** → **"Nueva implementación"**
2. Haz clic en el icono de engranaje ⚙️ junto a "Seleccionar tipo"
3. Selecciona **"Aplicación web"**
4. Configura:
   - **Descripción**: "Portal de Miembros v1"
   - **Ejecutar como**: "Yo (tu email)"
   - **Quién tiene acceso**: **"Cualquier persona"** (importante para que funcione el login)
5. Haz clic en **"Implementar"**
6. Copia la **URL de la aplicación web** que aparece
7. Haz clic en **"Listo"**

### 7. Añadir miembros reales

1. Vuelve al Google Sheet
2. Ve a la hoja **"Miembros"**
3. **Mantén la fila 1** (encabezados) tal cual
4. **Borra las filas 2-4** (datos de ejemplo)
5. Añade los miembros reales con este formato:

| Nombre Completo | Email | Pagado hasta |
|----------------|-------|-------------|
| María García López | maria@gmail.com | 31/12/2026 |
| Juan Pérez Ruiz | juan@gmail.com | 31/01/2026 |

**Importante:**
- El **Email** debe ser el mismo con el que el miembro hará login en Google
- El **Pagado hasta** debe ser una fecha (formato: 31/12/2026 o usar el selector de fechas de Google Sheets)
- Si la fecha es **mayor o igual a hoy**, el miembro aparecerá como **activo**
- Si la fecha es **anterior a hoy**, aparecerá como **pago pendiente**
- En la web se mostrará solo el **mes y año** (ej: "Diciembre 2026")

## 🌐 Usar la aplicación

### Para los administradores:
1. Comparte la URL de la web app con los miembros
2. Para actualizar datos, simplemente edita el Google Sheet
3. Los cambios son inmediatos (puede tardar unos segundos en verse)

### Para los miembros:
1. Abren la URL en su navegador
2. Google les pedirá que hagan login
3. Verán su estado de membresía automáticamente

## 🔄 Actualizar la aplicación

Si haces cambios en el código:

1. Ve al editor de Apps Script
2. Haz los cambios que necesites
3. Guarda
4. Ve a **"Implementar"** → **"Administrar implementaciones"**
5. Haz clic en el icono del lápiz ✏️
6. En **"Versión"**, selecciona **"Nueva versión"**
7. Haz clic en **"Implementar"**

La URL seguirá siendo la misma, no necesitas compartir una nueva.

## 📊 Estructura de datos en el Sheet

La hoja "Miembros" debe tener estas columnas (en este orden):

1. **Nombre Completo** (texto): Nombre y apellidos del miembro
2. **Email** (texto): Email con el que harán login (debe ser Gmail o cuenta Google)
3. **Pagado hasta** (fecha): Fecha de caducidad de la membresía

**Ejemplo de fechas:**
- Si pones `31/12/2026` → Miembro activo hasta fin de año
- Si pones `28/02/2026` → Miembro activo hasta febrero
- La web mostrará: "Diciembre 2026" o "Febrero 2026" (sin día)

## 💡 Consejos

- **Backups**: Google guarda el historial automáticamente. Ve a **Archivo → Historial de versiones**
- **Permisos**: El Google Sheet debe estar en tu cuenta, no necesitas compartirlo con nadie
- **Emails**: Asegúrate de que los emails estén bien escritos, sin espacios extra
- **Privacidad**: Solo cada miembro puede ver su propia información, no la de otros

## 🆘 Solución de problemas

### "No se encontró tu email"
- Verifica que el email en el Sheet coincida exactamente con el email de login
- Comprueba que no haya espacios extra en el Sheet

### La web no carga
- Verifica que la implementación esté configurada como "Cualquier persona"
- Asegúrate de que hayas dado todos los permisos necesarios

### Los cambios no se ven
- Espera 1-2 minutos
- Prueba a refrescar la página (F5)
- Si has cambiado código, asegúrate de crear una nueva versión de la implementación

## 🔒 Seguridad y privacidad

- Cada usuario solo ve su propia información
- El login lo gestiona Google (muy seguro)
- Solo tú tienes acceso al Google Sheet con todos los datos
- No se almacenan contraseñas (usa OAuth de Google)

## 💰 Costes

**¡TOTALMENTE GRATIS!** 🎉

- Google Apps Script: Gratis
- Google Sheets: Gratis
- Límites muy generosos (más que suficientes para una asociación)

## 📧 Soporte

Para dudas o problemas, contacta con el administrador de Menorca Wargames.

---

**¡Disfruta de tu nuevo portal de miembros!** 🎲
