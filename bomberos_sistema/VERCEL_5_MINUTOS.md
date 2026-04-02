# ⚡ VERCEL EN 5 MINUTOS

**La forma más rápida de poner tu project en línea.**

---

## 🎯 Si Tienes Prisa

### Requisito: Código en GitHub

**¿Ya está ahí?**
- **SÍ:** Ve al PASO 1
- **NO:** 2 minutes para subir

```powershell
cd "tu-carpeta-proyecto"
git init
git add .
git commit -m "first commit"
git remote add origin https://github.com/TU/repo.git
git push -u origin main
```

---

## PASO 1: Vercel Sign Up (1 min)

```
1. https://vercel.com
2. Sign Up → (usa GitHub)
3. Autoriza Vercel
```

---

## PASO 2: Import Repository (1 min)

```
1. Dashboard → Add New → Project
2. Busca "bomberos_sistema"
3. Click Import
```

---

## PASO 3: Deploy (1 min)

```
1. Deja configuración por defecto
2. Click "Deploy"
3. Espera (automático)
```

---

## PASO 4: ¡Listo! (1 min)

```
Tu sitio está en:
https://bomberos-sistema-XXXXX.vercel.app

Compartir con en equipo ✅
```

---

## ✅ Verificación Rápida

```
□ Sitio abre
□ Ves COLORES (CSS) ✅
□ Presiona F12 → Network → styles.css = 200 ✅
□ Llenas campo → "Guardar" → ¡Funciona! ✅
```

---

## Si Hay Problemas

### CSS muestra 404
```
1. GitHub → ¿Contiene css/styles.css? 
   NO → git push de nuevo
   
2. Vercel Dashboard → Click "Redeploy"

3. Espera 1-2 minutes

4. Recarga sitio (Ctrl+F5)
```

### Sitio muestra 404
```
1. GitHub → ¿index.html está en RAÍZ?
   NO → Múevelo
   
2. git push

3. Vercel Redeploy
```

---

## 🚀 Próximo: Futuras Actualizaciones

Cada cambio es automático:

```powershell
# Haces cambios
# Luego:
git add .
git commit -m "cambios"
git push

# → Vercel redeploy automático
# → 30 seg después: EN VIVO
```

---

## 🎉 ¡Listo!

**Tu Sistema está en Vercel. En vivo. Para todo el mundo. 🌍**

---

**Documentación completa:** Ver `GUIA_VERCEL.md` o `VERCEL_PASO_A_PASO.md`
