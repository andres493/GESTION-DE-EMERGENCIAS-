# ✅ VERIFICACIÓN VISUAL - CSS en Hostinger

**Usa esta guía para verificar que todo funciona ANTES y DESPUÉS de subir a Hostinger.**

---

## 🔍 ANTES DE SUBIR (En tu PC)

### Verify 1: ¿Existe el archivo?

Abre Explorador de Windows en:
```
c:\Users\Usuario\Downloads\BASE DE DATOS BOMBEROS COLOMBIA\bomberos_sistema\
```

**Debe ver:**
```
📁 bomberos_sistema/
├── 📁 css/
│   └── 📄 styles.css              ✅ DEBE ESTAR AQUÍ
├── 📁 js/
│   ├── app.js
│   ├── backup.js
│   └── persistence.js
├── 📁 assets/
│   └── 📁 images/
│       └── logo.png
├── 📄 index.html
├── 📄 sw.js
└── ... otros archivos
```

**Si NO ves `css/styles.css`:**
→ ❌ Problema grave. Contacta soporte.

**Si SÍ lo ves:**
→ ✅ Continúa al siguiente paso.

---

### Verify 2: ¿Está el import correcto en HTML?

Abre `index.html` en un editor (Notepad, VS Code, etc.)

Busca la línea que diga:
```html
<link rel="stylesheet" href="css/styles.css">
```

**Debe estar:**
- ✅ Exactamente así (minúsculas)
- ✅ En la sección `<head>`
- ✅ ANTES de `</head>`
- ✅ Sin "/" al inicio

**Ubicación correcta en el archivo:**
```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sistema de Gestión de Emergencias - Bomberos Colombia</title>
    <link rel="stylesheet" href="css/styles.css">  ✅ AQUÍ DEBE ESTAR
    <link rel="stylesheet" href="https://... leaflet ...">
</head>
```

**Si está diferente:**
→ ❌ Edítalo para que sea exactamente: `<link rel="stylesheet" href="css/styles.css">`

**Si está correcto:**
→ ✅ Continúa.

---

### Verify 3: ¿Git está configurado?

Abre Terminal PowerShell DENTRO de la carpeta:

```powershell
# 1. Ve a la carpeta
cd "c:\Users\Usuario\Downloads\BASE DE DATOS BOMBEROS COLOMBIA\bomberos_sistema\"

# 2. Verifica que Git existe
git status

# Debe mostrar algo como:
# On branch main
# nothing to commit, working tree clean
# ✅ O cambios pendientes (eso está bien)
```

**Si muestra error: "git: comando no reconocido"**
→ ❌ Necesitas instalar Git: https://git-scm.com/

**Si muestra el status:**
→ ✅ Git está listo.

---

### Verify 4: ¿El archivo CSS está en Git?

```powershell
# Verifica si css/styles.css está tracked
git ls-files | findstr "styles.css"

# Debe mostrar:
# css/styles.css
```

**Si NO aparece:**
```powershell
# Agrega todo
git add .

# Verifica de nuevo
git status
# Debe mostrar: css/styles.css en "Changes to be committed"
```

**Si aparece:**
→ ✅ Archivo está tracked.

---

### Verify 5: ¿Fue pusheado a GitHub?

```powershell
# Ve a GitHub en navegador
# https://github.com/TU_USUARIO/TU_REPOSITORIO

# Busca la carpeta "css"
# Abre "css"
# Verifica que está "styles.css"
```

**Si ves "Error 404" o carpeta vacía:**
→ ❌ El archivo NO se subió a GitHub.
**Solución:** Haz `git push origin main` desde PowerShell

**Si ves "styles.css" en GitHub:**
→ ✅ Ready para Hostinger.

---

## 🚀 DESPUÉS DE SUBIR A HOSTINGER

### Verify 6: ¿Está en el servidor?

En Hostinger, abre cPanel → File Manager:

```
Navega a: /public_html/bomberos_sistema/

Debe ver:
📁 public_html/
└── 📁 bomberos_sistema/
    ├── 📁 css/
    │   └── 📄 styles.css        ✅ DEBE ESTAR
    ├── 📁 js/
    ├── 📁 assets/
    ├── 📄 index.html
    └── 📄 sw.js
```

**Si NO ves la carpeta `css/`:**
→ ❌ No se subió. Haz Git Integration o sube por FTP.

**Si ves `css/` pero está vacía:**
→ ❌ Problema con el upload. Carga manual via FTP.

**Si ves `css/styles.css`:**
→ ✅ Archivo está en el servidor.

---

### Verify 7: ¿Los permisos son correctos?

En cPanel File Manager:

1. Click derecho en `styles.css`
2. Selecciona "Change Permissions"
3. Debe mostrar: **644** (o similar numérico)

**Si muestra diferente:**
→ Cámbialo a **644**

**Si está 644:**
→ ✅ Permisos correctos.

---

### Verify 8: ¿Se carga en el navegador?

Abre tu sitio en Hostinger en el navegador:
```
https://tu-dominio.com/
o
http://tu-dominio.com/ (si no tiene HTTPS)
```

**Presiona F12** para abrir DevTools

**Pestaña "Console":**
- Si ves líneas rojas = Hay errores
- Si está limpia = ✅ No hay errores

**Busca esta línea:**
```
Failed to load resource: the server responded with a status of 404 (Not Found)
...css/styles.css
```

**Si ves esto:**
→ ❌ CSS no se cargó. Status 404 = no existe en servidor.

**Si NO ves esto:**
→ ✅ CSS se cargó correctamente.

---

### Verify 9: ¿Se ve con estilos?

Mira la página en Hostinger:

**Debe verse:**
- ✅ Logo grande en la esquina superior izquierda
- ✅ Botones con colores (azul, verde, rojo, naranja)
- ✅ Formulario bien espaciado
- ✅ Tabla con bordes y colores alternados
- ✅ Todo tiene colores y diseño

**Si se ve plano (sin colores ni estilos):**
→ ❌ CSS no se cargó. Ve a Verify 8.

**Si se ve con estilos:**
→ ✅ ¡LISTO! CSS funciona perfectamente.

---

### Verify 10: DevTools Network Tab

En DevTools (F12):

1. Ve a pestaña **Network**
2. Recarga la página (Ctrl+F5)
3. Busca en la lista: **styles.css**
4. Click en ella

**Columna "Status" debe mostrar:**
- ✅ **200** = Funciona perfectamente
- ⚠️ **304** = En caché (también está bien)
- ❌ **404** = No existe en servidor
- ❌ **403** = Permiso denegado
- ❌ **500** = Error del servidor

**Si ves 200 o 304:**
→ ✅ CSS se cargó correctamente.

**Si ves 404:**
→ ❌ El archivo NO está en `/public_html/bomberos_sistema/css/styles.css`
**Solución:** Verifica Verify 6 y 7.

**Si ves 403:**
→ ❌ Permisos insuficientes.
**Solución:** Cámbia permisos a 644 (Verify 7).

---

## 📊 Tabla de Diagnóstico

Si algo falla, usa esta tabla para saber dónde está el problema:

| Síntoma | Causa | Solución |
|---------|-------|----------|
| CSS no ve en GitHub | No hizo push | `git push origin main` |
| CSS no ve en Hostinger | No se subió via Git o FTP | Sube manual vía FTP |
| CSS existe en Hostinger pero muestra 404 | Ruta incorrecta | Verifica que está en `/css/styles.css` |
| CSS existe pero status 403 | Permisos incorrectos | Cambia a 644 |
| CSS se carga (200) pero no ve estilos | Ruta en HTML es incorrecta | Verifica `href="css/styles.css"` en index.html |
| Todo funciona en PC pero no en Hostinger | Git/FTP no subió todo | Sube todos los archivos nuevamente |

---

## 🆘 Troubleshooter Rápido

### "Puede ver en GitHub pero no en Hostinger"
```
CAUSA: Hostinger no descargó de GitHub
SOLUCIÓN: 
1. En Hostinger: Vuelve a hacer Deploy desde Git Integration
2. O: Sube manual vía FTP los archivos de css/
3. Espera 5 minutos y recarga
```

### "Puede ver en Hostinger pero no carga en navegador"
```
CAUSA: Archivo está en servidor pero ruta es incorrecta
SOLUCIÓN:
1. DevTools Network → busca "styles.css"
2. Verifica Status (200? 404? 403?)
3. Si 404 → archivo no está en servidor
4. Si 200 → verifica que index.html tiene ruta correcta
```

### "Todo parece bien pero no se ven  estilos"
```
CAUSA: Caché del navegador
SOLUCIÓN:
1. Presiona Ctrl+Shift+Del en navegador
2. Marca: Cached images and files
3. Limpia
4. Recarga página (Ctrl+F5)
```

---

## ✅ Checklist Final (Marcar conforme completes)

### ANTES de Subir
- [ ] El archivo `css/styles.css` existe en mi PC
- [ ] La ruta en `index.html` es: `<link rel="stylesheet" href="css/styles.css">`
- [ ] El archivo está en Git (visible con `git ls-files`)
- [ ] Hice `git push` y está en GitHub
- [ ] Veo `css/styles.css` cuando voy a GitHub en navegador

### DESPUÉS de Subir a Hostinger
- [ ] El archivo existe en cPanel File Manager (`/public_html/css/styles.css`)
- [ ] Los permisos son 644
- [ ] La página se carga en navegador
- [ ] DevTools Console NO tiene error 404 para CSS
- [ ] DevTools Network muestra `styles.css` con status 200
- [ ] La página se ve con COLORES y ESTILOS (no plana)
- [ ] Presiono F5 y todavía funciona
- [ ] Presiono Ctrl+F5 (recarga fuerte) y todavía funciona

---

## 🎉 Si todo está en Verify 10 como ✅

**¡FELICIDADES! CSS está funcionando perfectamente en Hostinger.**

---

**Usa esta guía cada vez que hagas cambios en CSS o subas a un servidor nuevo.**

**Si algo falla, revisa el tabla "Tabla de Diagnóstico" o "Troubleshooter Rápido".**
