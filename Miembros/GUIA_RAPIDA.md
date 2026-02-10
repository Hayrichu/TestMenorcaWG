# ⚡ Guía Rápida de Implementación

## Pasos en 5 minutos:

### 1️⃣ Crear Google Sheet
- Ve a [sheets.google.com](https://sheets.google.com)
- Nueva hoja → Nómbrala "Menorca Wargames - Miembros"

### 2️⃣ Abrir Apps Script
- En el Sheet: **Extensiones → Apps Script**

### 3️⃣ Pegar código backend
- Borra contenido de `Code.gs`
- Copia y pega el contenido del archivo `Code.gs` de este proyecto
- Guarda (💾)

### 4️⃣ Crear archivo HTML
- Click en **+** junto a "Archivos" → **HTML**
- Nómbralo: `Index`
- Borra contenido
- Copia y pega el contenido del archivo `Index.html` de este proyecto
- Guarda (💾)

### 5️⃣ Inicializar datos
- En el menú desplegable, selecciona: `inicializarHoja`
- Click en **Ejecutar** (▶️)
- **Autoriza permisos** (primera vez):
  - "Revisar permisos"
  - Tu cuenta
  - "Avanzado" → "Ir a [proyecto] (no seguro)"
  - "Permitir"
- Ejecuta de nuevo (▶️)
- ¡Listo! Verás la hoja "Miembros" creada

### 6️⃣ Desplegar web app
- Click en **"Implementar"** → **"Nueva implementación"**
- Engranaje ⚙️ → **"Aplicación web"**
- Configurar:
  - Ejecutar como: "Yo"
  - Quién tiene acceso: **"Cualquier persona"**
- **Implementar**
- **Copia la URL** 📋
- Listo

### 7️⃣ Añadir miembros
- Vuelve al Google Sheet
- Hoja "Miembros"
- Borra filas de ejemplo (2-4)
- Añade miembros reales:
  - Columna A: Nombre completo
  - Columna B: Email (importante: debe ser su email de Google)
  - Columna C: Pagado hasta (fecha de caducidad, ej: 31/12/2026)

## ✅ ¡Ya está!

Comparte la URL con tus miembros. Cuando abran el link:
1. Google les pedirá login
2. Verán su estado automáticamente

## 🔄 Para actualizar datos:
Simplemente edita el Google Sheet. ¡Los cambios son instantáneos!

## 📝 Notas importantes:
- ✅ Los emails en el Sheet deben coincidir con los de login
- ✅ "Pagado hasta" debe ser una **fecha** (31/12/2026)
- ✅ Si la fecha es **mayor o igual a hoy** → Miembro activo ✓
- ✅ Si la fecha es **anterior a hoy** → Pago pendiente ✗
- ✅ En la web se muestra solo **mes/año** (ej: "Diciembre 2026")
- ✅ Cada miembro solo ve su propia información
- ✅ Solo tú puedes ver y editar el Sheet completo

## 💰 Coste total: **0€** (100% gratis)

---
¿Dudas? Consulta el [README.md](README.md) completo
