# 📤 GUÍA: Subir Correctamente a GitHub para Hostinger

**Problema:** Archivos no se suben correctamente al repositorio.  
**Solución:** Seguir estos pasos exactos.

---

## 🎯 ¿Por Qué CSS No Aparece en Hostinger?

**Causa más común:** El archivo está en tu PC, pero **NO está en el repositorio GitHub**.

Ejemplo:
```
Tu PC:
c:\...\bomberos_sistema\
├── css/styles.css  ✅ EXISTE AQUÍ

GitHub:
bomberos_sistema/
├── css/
│   └── (VACÍO) ❌ NO SUBIÓ
```

---

## 🚀 SOLUCIÓN: 7 Pasos para Subir Correctamente

### PASO 1: Abre Terminal PowerShell

```powershell
# En Windows: Click derecho en carpeta → Abrir PowerShell aquí
# O ejecuta manualmente:
cd "c:\Users\Usuario\Downloads\BASE DE DATOS BOMBEROS COLOMBIA\bomberos_sistema\"
```

---

### PASO 2: Verifica que Git Está Instalado

```powershell
# Verifica git
git --version

# Debe mostrar algo como: git version 2.40.0
```

Si no lo tienes, descarga desde: https://git-scm.com/

---

### PASO 3: Inicializa el Repositorio (Si es nuevo)

```powershell
# Si es la primera vez:
git init

# Verifica status
git status
# Debe mostrar: On branch master / nothing to commit
```

---

### PASO 4: Configura Remote (Tu repositorio GitHub)

```powershell
# Agrega tu repositorio GitHub
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git

# Verifica:
git remote -v
# Debe mostrar tu URL de GitHub
```

**Si ya existe:**
```powershell
# Ver el remote actual
git remote -v

# Si necesitas cambiar:
git remote set-url origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
```

---

### PASO 5: Agrega TODOS los Archivos

**IMPORTANTE:** Debe incluir la carpeta `css/` y `styles.css`

```powershell
# Agrega todo
git add .

# Verifica qué se agregó:
git status
```

**Debe mostrar algo como:**
```
Changes to be committed:
  new file:   .gitignore
  new file:   .htaccess
  new file:   CHECKLIST_DEPLOYMENT.md
  new file:   COMIENZA_AQUI.md
  new file:   css/styles.css              ✅ IMPORTANTE
  new file:   index.html
  new file:   js/app.js
  ...
```

**Si NO ves `css/styles.css` en la lista:**
1. Verifica que el archivo existe:
   ```powershell
   ls css/styles.css
   # Debe mostrar: Mode     LastWriteTime         Length Name
   #               ----     -----WrueTime         ------ ----
   #               -a----  01/04/2026...        123456 styles.css
   ```

2. Si no existe, es un problema serio. Verifica que no está corrupto.

3. Si existe pero no aparece en `git status`, está en `.gitignore`:
   ```powershell
   # Verifica if está ignorado
   git check-ignore css/styles.css
   
   # Si muestra algo, está ignorado. Elimina esa línea de .gitignore
   ```

---

### PASO 6: Commit de los Cambios

```powershell
# Crea un commit con mensaje
git commit -m "Primer commit: adding all project files including CSS"

# Verifica:
git log
# Debe mostrar tu commit reciente
```

---

### PASO 7: Push a GitHub

```powershell
# Sube a GitHub
git push -u origin main

# Si falla con "main", intenta "master":
git push -u origin master

# Espera a que termine
```

**Posibles errores:**
```
fatal: 'origin' does not appear to be a git repository
→ Solución: Hiciste git init pero no agregaste remote. Vuelve al PASO 4

Permission denied (publickey)
→ Solución: Configura SSH key en GitHub o usa HTTPS

Branch 'main' set up to track...
→ ✅ ÉXITO! Ya está en GitHub
```

---

## ✅ VERIFICA en GitHub

1. Abre: https://github.com/TU_USUARIO/TU_REPOSITORIO
2. En la lista de archivos, debe ver:
   ```
   📁 css/
   📁 js/
   📁 assets/
   📄 index.html
   📄 styles.css
   ✅ TODOS PRESENTES
   ```
3. Clickea en `css/` y debe mostrar `styles.css` adentro

---

## 🔗 Configura en Hostinger

Una vez que los archivos están en GitHub:

### Opción 1: Deployment automático desde Hostinger

1. En Hostinger, ve a:
   ```
   Hosting → Git Integration
   ```

2. Click "Connect with GitHub"

3. Selecciona:
   - Repository: `TU_USUARIO/TU_REPOSITORIO`
   - Branch: `main` (o `master`)
   - Deploy directory: `/public_html/`

4. Click "Deploy"

5. Espera 2-5 minutos

6. Abre tu sitio y presiona F12 (DevTools)

7. En Console, verifica que NO hay error 404 para `/css/styles.css`

### Opción 2: Deploy Manual por FTP

Si prefieres control total:

```powershell
# 1. Descarga FileZilla: https://filezilla-project.org/

# 2. En FileZilla:
#    Host: tu-dominio.hostinger.com (o IP)
#    Usuario: tu usuario FTP
#    Contraseña: tu contraseña FTP
#    Puerto: 21 (FTP) o 22 (SFTP)

# 3. Sube:
#    LOCAL PC                          →  SERVIDOR HOSTINGER
#    css/styles.css                    →  /public_html/css/styles.css
#    js/app.js                         →  /public_html/js/app.js
#    js/persistence.js                 →  /public_html/js/persistence.js
#    js/backup.js                      →  /public_html/js/backup.js
#    index.html                        →  /public_html/index.html
#    assets/images/logo.png            →  /public_html/assets/images/logo.png

# 4. Verifica permisos:
#    Click derecho en css/styles.css
#    File permissions → 644
```

---

##  Solución de Problemas

### ❌ "CSS sigue sin funcionar en Hostinger"

**Paso 1: Verifica que está en GitHub**
```
1. Abre GitHub
2. Va a tu repositorio
3. Busca la carpeta "css"
4. Debe estar ahí
```

**Paso 2: Fuerza recarga en navegador**
```
Hostinger:
1. Abre tu sitio
2. Presiona Ctrl+Shift+Del
3. Limpia caché del navegador
4. Presiona Ctrl+F5 (recarga fuerte)
```

**Paso 3: Verifica con DevTools**
```
1. F12 en Hostinger
2. Pestaña "Network"
3. Recarga la página
4. Busca "styles.css" en la lista
5. Click en ella
6. Ve la columna "Status"
   - 200 = ✅ Funciona
   - 404 = ❌ No existe en servidor
   - 403 = ❌ Permiso denegado
```

**Paso 4: Si status es 404**
```
Significa que el archivo NO está en el servidor.
Soluciones:
1. Sube via FTP manualmente (opción 2 arriba)
2. Contacta a Hostinger support
3. Verifica que en GitHub está el archivo
```

---

## 📝 Guía Rápida Para Futuras Actualizaciones

Una vez que tengas GitHub conectado a Hostinger:

```powershell
# Cada vez que cambies algo:

# 1. Verifica cambios
git status

# 2. Agrega cambios
git add .

# 3. Commit
git commit -m "Descripción de cambios"

# 4. Push
git push

# 5. Hostinger automáticamente actualiza (si usas Git Integration)
# O manualmente sube via FTP
```

---

## ✅ Checklist Completo

| Paso | Hecho |
|------|-------|
| Git instalado | [ ] |
| Repositorio GitHub creado | [ ] |
| Git init en carpeta local | [ ] |
| Remote agregado correctamente | [ ] |
| `git add .` ejecutado | [ ] |
| `css/styles.css` en `git status` | [ ] |
| `git commit` hecho | [ ] |
| `git push` exitoso | [ ] |
| Archivos visibles en GitHub | [ ] |
| Deployment a Hostinger hecho | [ ] |
| CSS cargando con status 200 | [ ] |

---

## 📞 Comandos Útiles

```powershell
# Ver status actual
git status

# Ver commits history
git log

# Ver archivos en staging
git diff --cached

# Deshacer cambios (antes de commit)
git reset

# Si necesitas forzar push (último recurso)
git push -f origin main

# Ver remote
git remote -v

# Cambiar URL de remote
git remote set-url origin NUEVA_URL
```

---

## 🎓 Resumen

```
TU PC (Local)
    ↓
    css/styles.css existe ✅
    ↓
git add . y git push
    ↓
GITHUB (Remoto)
    ↓
    css/styles.css subido ✅
    ↓
Hostinger (Deploy)
    ↓
    css/styles.css descargado ✅
    ↓
    Tu sitio carga estilos ✅
```

---

**Sigue estos pasos exactamente y el CSS funcionará perfectamente en Hostinger.**
