# 📸 GUÍA VISUAL: Vercel Paso-a-Paso con Capturas

**Si prefieres ver exactamente dónde clickear, aquí está.**

---

## 🎯 Estructura de la Guía

```
PASO 1: GitHub (Código en la nube)
   ↓
PASO 2: Vercel (Cuenta)
   ↓
PASO 3: Conectar GitHub a Vercel
   ↓
PASO 4: Deploy automático
   ↓
PASO 5: Verificación en vivo
   ↓
🎉 ¡LISTO EN VERCEL!
```

---

## PASO 1️⃣: GitHub (5 minutos)

### ¿Ya tienes GitHub con tu código?

**SÍ:** Salta a PASO 2️⃣

**NO:** Haz esto:

#### Substep 1A: Crear/Abrir Repositorio

1. Ve a: https://github.com
2. Login o crea cuenta
3. Click: **New Repository**

```
Repository name: bomberos_sistema
Description: Sistema de Gestión de Emergencias
Public: ✅ Selecciona
Initialize: ❌ Dejar vacío
Click: Create Repository
```

#### Substep 1B: Copiar URL

Después que crees:
```
Verás: https://github.com/TU_USUARIO/bomberos_sistema

Cópiala (la necesitarás en Verification 1B)
```

#### Substep 1C: Push Tu Código

**En PowerShell (en tu carpeta del proyecto):**

```powershell
cd "c:\Users\Usuario\Downloads\BASE DE DATOS BOMBEROS COLOMBIA\bomberos_sistema\"

git init

git add .

git commit -m "Initial commit: Sistema de Gestión de Emergencias"

# Reemplaza con tu URL de GitHub:
git remote add origin https://github.com/TU_USUARIO/bomberos_sistema.git

git branch -M main

git push -u origin main
```

**Espera a que termine (1-2 minutos)**

#### Substep 1D: Verificación

1. Abre GitHub en navegador
2. Ve a tu repositorio
3. **¿Ves todos los archivos?**
   - index.html ✅
   - css/ ✅
   - js/ ✅
   - assets/ ✅

**Si los ves:**
→ ✅ GitHub listo. Continúa PASO 2️⃣

**Si NO los ves:**
→ ❌ El push falló. Verifica el error en PowerShell.

---

## PASO 2️⃣: Crear Cuenta en Vercel (2 minutos)

### Abrir Vercel

1. Ve a: **https://vercel.com**

2. Página principal de Vercel (puedes ver el logo grande)

3. Click: **Sign Up** (arriba derecha)

```
┌─────────────────────────────────────────┐
│            VERCEL HOMEPAGE              │
│                                         │
│  [Sign Up] [Sign In]                   │
│                                         │
│  Vercel: The Easiest Way To Deploy     │
│  Static Sites & APIs                   │
│                                         │
│  [Get Started]                          │
└─────────────────────────────────────────┘
```

### Opciones para Sign Up

Te muestra 3 opciones:
```
[GitHub]        ← ELIGE ESTA (más fácil)
[GitLab]
[Bitbucket]
```

Click: **GitHub**

### Autorización

```
Vercel quiere acceso a tu GitHub.
Click: [Authorize Vercel]
```

### Configuración

```
GitHub Repository:
☐ Only select repositories (recomendado)
☑ All repositories (más fácil)

Click: Install & Authorize
```

### Primeras Preguntas (Opcional)

Vercel te pregunta:
```
"What will you build today?"
[Selecciona what applies]

Edad: [Skips o fills]

Email: [Tu email]

Click: Continue o Skip
```

**Resultado:** ✅ Tienes cuenta en Vercel

---

## PASO 3️⃣: Conectar GitHub a Vercel (1 minuto)

### Dashboard de Vercel

Después del Sign Up, ves:

```
┌──────────────────────────────────┐
│  Welcome to Vercel!              │
│                                  │
│  [New Project]                  │
│  [Import Project]               │ ← CLICK AQUÍ
│  [Create Template]              │
└──────────────────────────────────┘
```

Click: **Import Project** (o **Add New** → **Project**)

### Seleccionar Repositorio

```
┌──────────────────────────────────┐
│  Import Project                  │
│                                  │
│  GitHub                    ✅    │
│  [Authorize GitHub]              │
│                                  │
│  Repos:                          │
│  ┌──────────────────────────────┐
│  □ bomberos_sistema       ← BU  │
│  □ otro-proyecto                │
│  └──────────────────────────────┘
└──────────────────────────────────┘
```

Click: **bomberos_sistema**

### Configuración Básica

```
┌──────────────────────────────────┐
│  Configure Project               │
│                                  │
│  Project Name:                   │
│  \________________________________\
│   bomberos_sistema               │
│                                  │
│  Framework Preset:               │
│  [✓ Other (static)] ← CORRECTO   │
│                                  │
│  Build Command: [empty] ✅       │
│  Output Directory: [empty] ✅    │
│                                  │
│  [Deploy] ← CLICK AQUÍ           │
└──────────────────────────────────┘
```

Click: **Deploy**

---

## PASO 4️⃣: Deploy Automático (1-2 minutos)

### Durante Deploy

```
┌──────────────────────────────────┐
│  Deploying...                    │
│                                  │
│  🔄 Building...                  │
│     ████████░░░░░░░░░  50%      │
│                                  │
│  [Cancel Deployment]             │
└──────────────────────────────────┘
```

**Vercel automáticamente:**
1. Clona tu código
2. Prepara archivos
3. Despliega en servidores globales

**Tiempo:** 1-2 minutos

### Cuando Termina

```
┌──────────────────────────────────┐
│  ✅ Congratulations!             │
│                                  │
│  Your project is live.           │
│                                  │
│  🔗 https://bomberos-sistema-   │
│     1a2b3c4d.vercel.app         │
│                                  │
│  [Visit][Go to Dashboard]        │
└──────────────────────────────────┘
```

Click: **Visit** (o copia el enlace)

---

## PASO 5️⃣: Verificación en Vivo (2 minutos)

### Abre Tu Sitio

```
https://bomberos-sistema-XXXXX.vercel.app
```

### Checklist Visual

```
¿QUÉ VES?                          ¿QUÉ SIGNIFICA?

□ Página blanca/gris               ❌ CSS no cargó
  SIN colores                      

□ Logo grande en la esquina        ✅ CSS cargó bien
  Botones azules/verdes            
  Formulario con espacios          

□ Tabla con registros              ✅ BD funciona
  (si tienes datos previos)        

□ Mensaje "Sistema listo"          ✅ Todo funciona
  en la esquina                    

□ Widget con fecha/hora            ✅ JavaScript funciona
```

### Verificación Técnica: DevTools

**Presiona F12 en tu navegador Vercel:**

```
┌────────────────────────────────────┐
│ DevTools (F12)                     │
│                                    │
│ [Console] [Sources] [Network] ←   │
│                                    │
│ NETWORK TAB:                       │
│                                    │
│ Name         | Status | Type      │
│ ────────────────────────────────   │
│ bomberos-s.  │ 200    │ document  │
│ styles.css   │ 200    │ stylesheet│ ✅
│ app.js       │ 200    │ script    │ ✅
│ leaflet.css  │ 200    │ stylesheet│ ✅
└────────────────────────────────────┘
```

**Si ves "404" en styles.css:**
→ ❌ CSS no se subió a GitHub. Ve a Troubleshooting abajo.

**Si todos "200":**
→ ✅ ¡LISTO! Todo en vivo.

---

## ✅ Verificaciones Finales (Checklist)

### Visual Check
```
□ Veo logo grande
□ Veo colores en botones
□ Veo tabla bien formateada
□ NO veo errores rojos
```

### Funcional Check
```
□ Lleno un campo
□ Click "Guardar Emergencia"
□ Aparece "Emergencia guardada"
□ Los datos se guardan en Device Storage
```

### Export Check
```
□ Click "Exportar a Excel"
□ Se descarga CSV
□ Excel se puede abrir
□ Tiene datos correctos
```

### Network Check (F12)
```
□ ALL archivos tienen Status 200
□ Especialmente: styles.css = 200
□ Si alguno es 404 → ve a abajo
```

---

## 🆘 Troubleshooting Visual

### ❌ Problema: CSS muestra 404 en Network

**Significado:**
```
✗ styles.css no existe en el servidor
✗ GitHub no tiene el archivo
✗ O la ruta es incorrecta
```

**Solución:**

1. **Verifica en GitHub:**
   ```
   1. https://github.com/TU_USUARIO/bomberos_sistema
   2. ¿Ves carpeta "css"?
   3. ¿Dentro ves "styles.css"?
   
   NO → El archivo no se subió a GitHub
   ```

2. **Si NO lo ves en GitHub:**
   ```powershell
   # En PowerShell:
   git add css/styles.css
   git commit -m "add css file"
   git push
   
   # Espera 1 minuto
   ```

3. **Redeploy en Vercel:**
   ```
   Dashboard → Deployments
   Click el último
   Click "Redeploy"
   Espera 1-2 minutos
   ```

4. **Recarga tu sitio:**
   ```
   Ctrl+F5 (recarga fuerte)
   F12 → Recarga Network tab
   Busca styles.css → debe ser 200
   ```

---

### ❌ Problema: Sitio muestra 404

**Significado:**
```
✗ index.html no existe o está en carpeta incorrecta
✗ Vercel no lo puede encontrar
```

**Solución:**

1. **Verifica estructura en GitHub:**
   ```
   Repository root debe contener:
   
   ✅ index.html (aquí mismo, no en carpeta)
   ✅ css/ (carpeta)
   ✅ js/ (carpeta)
   ✅ assets/ (carpeta)
   
   Si index.html está dentro de "src/" o "public/":
   ❌ MOVI el archivo a la RAÍZ
   ```

2. **Si moviste algo:**
   ```powershell
   git add .
   git commit -m "move index.html to root"
   git push
   ```

3. **En Vercel:**
   ```
   Click "Redeploy"
   Espera
   ```

---

### ❌ Problema: Datos no se guardan

**Significación:**
```
✗ IndexedDB no funciona
✗ O Service Worker tiene problema
```

**Solución:**

```
1. Abre DevTools (F12)
2. va a "Application"
3. Storage → IndexedDB
4. ¿Ves "bomberos-sistema"?
   
   SÍ → ✅ IndexedDB está activo
   NO → Intenta guardar algo
       → Luego abre DevTools de nuevo
```

---

## 🎯 Resumen Visual (3 Pasos)

```
┌─────────────────────────────────┐
│ PASO 1: GitHub                  │
│ Tu código en https://github.com │
│                                 │
│        ↓                         │
│                                 │
│ PASO 2: Vercel Import           │
│ Click [Import] desde GitHub     │
│                                 │
│        ↓                         │
│                                 │
│ PASO 3: Deploy                  │
│ Click [Deploy]                  │
│ Espera 1-2 minutos              │
│                                 │
│        ↓                         │
│                                 │
│ 🎉 ¡SITIO EN VIVO!             │
│ https://bomberos-sistema-XX...  │
│    .vercel.app                  │
└─────────────────────────────────┘
```

---

## 📋 Checklist (Marca conforme completes)

### Pre-Deploy
- [ ] Código en PC funciona
- [ ] Código está en GitHub
- [ ] ¿Ves index.html en GitHub raíz?
- [ ] ¿Ves css/styles.css en GitHub?

### Deploy
- [ ] Cuenta Vercel creada
- [ ] Repositorio importado
- [ ] Configuración por defecto OK
- [ ] Click Deploy
- [ ] Esperé 1-2 minutos

### Post-Deploy
- [ ] Sitio abre sin errores
- [ ] Veo COLORES (CSS cargó)
- [ ] F12 Network muestra 200 para CSS
- [ ] Puedo llenar y guardar datos
- [ ] Exportación a Excel funciona

**Si todos ✅:**
## 🎉 ¡LISTO EN VERCEL!

---

## 🚀 Próximos Pasos

### Compartir
```
Tu dominio Vercel:
https://bomberos-sistema-XXXXX.vercel.app

Comparte con:
- Tu equipo
- Stakeholders
- Usuarios
```

### Dominio Personalizado (Opcional)
```
Si quieres:
www.mibomberos.com

1. Compra el dominio
2. En Vercel Dashboard → Settings → Domains
3. Agrega tu dominio
4. Sigue instrucciones de DNS
5. Espera 24 horas
```

### Futuras Actualizaciones
```
Cada vez que hagas cambios:

git add .
git commit -m "descripción"
git push

→ Vercel redeploy automático
→ 30 segundos después: cambios en vivo
```

---

**¡Tu Sistema de Gestión de Emergencias está VIVO EN VERCEL!** 🚀

**¿Algo no funcionó?** Ve a la sección "Troubleshooting Visual" arriba.
