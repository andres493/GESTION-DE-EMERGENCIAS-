# 🚀 GUÍA DE DEPLOYMENT A PRODUCCIÓN

Instrucciones paso a paso para subir tu Sistema de Gestión de Emergencias a internet.

---

## 🎯 Opciones de Hosting

### **OPCIÓN 1: Netlify (Recomendado - Más Fácil)** ⭐

#### Ventajas
- ✅ Gratis para SPA
- ✅ HTTPS automático
- ✅ Deployment con git o drag-drop
- ✅ Build automático
- ✅ Soporte para Service Workers

#### Pasos:

1. **Crear Cuenta**
   - Visita: https://www.netlify.com/
   - Click: "Sign up"
   - Usa email o GitHub

2. **Preparar Carpeta**
   - Carpeta: `bomberos_sistema/`
   - Archivos: index.html, css, js, assets, sw.js, .htaccess

3. **Subir (Opción A - Drag & Drop)**
   - En Netlify dashboard
   - Drag & Drop la carpeta
   - Espera 1-2 minutos
   - Se asigna URL: `https://xxxxx.netlify.app`

4. **Subir (Opción B - Git)**
   - En GitHub: `New Repository`
   - Sube todos los archivos
   - En Netlify: "New site from Git"
   - Conecta repositorio
   - Deploy automático

5. **Configurar Dominio Personalizado**
   - En Netlify: Domain settings
   - Agrega tu dominio
   - Apunta DNS a Netlify

---

### **OPCIÓN 2: Vercel (También Fácil)**

#### Ventajas
- ✅ Gratis para proyectos estáticos
- ✅ Performance excelente
- ✅ Edge functions
- ✅ Analytics integrado

#### Pasos:

1. **Crear Cuenta**
   - Visita: https://vercel.com/
   - Sign up con GitHub, GitLab, Bitbucket

2. **Deploy**
   - Conecta repositorio
   - Vercel detecta automáticamente
   - Click "Deploy"
   - URL: `https://xxxxx.vercel.app`

3. **Dominio Personalizado**
   - En Vercel settings
   - Añade dominio
   - Apunta DNS

---

### **OPCIÓN 3: GitHub Pages (Gratuito)**

#### Ventajas
- ✅ Completamente gratuito
- ✅ GitHub incluido
- ✅ Fácil deploy
- ✅ HTTPS incluido

#### Pasos:

1. **Crear Repositorio**
   - En GitHub: New Repository
   - Nombre: `bomberos_sistema`
   - Public
   - Sube archivos

2. **Habilitar Pages**
   - Repository Settings
   - Scroll a "GitHub Pages"
   - Source: main branch
   - Save

3. **URL**
   - `https://usuario.github.io/bomberos_sistema/`

4. **Dominio Personalizado (Opcional)**
   - En GitHub Pages settings
   - Agrega tu dominio
   - Actualiza DNS

---

### **OPCIÓN 4: Hosting Tradicional (FTP)**

#### Requisitos
- Hosting con acceso FTP
- HTTPS habilitado
- Soporte para .htaccess
- PHP (opcional, para backend futuro)

#### Pasos:

1. **Preparar Server**
   - Compra hosting (GoDaddy, Bluehost, etc.)
   - Obtén credenciales FTP
   - HTTPS activado

2. **Conectar por FTP**
   - Descarga FileZilla
   - Conecta con credenciales FTP
   - Crea carpeta `/public_html/bomberos/`

3. **Subir Archivos**
   ```
   /public_html/bomberos/
   ├── index.html
   ├── sw.js
   ├── .htaccess
   ├── css/
   │   └── styles.css
   ├── js/
   │   ├── app.js
   │   ├── backup.js
   │   └── persistence.js
   └── assets/
       └── images/
           └── logo.png
   ```

4. **Configurar .htaccess**
   - Verifica que esté en `/public_html/bomberos/.htaccess`
   - Contenido:
   ```apache
   <IfModule mod_rewrite.c>
       RewriteEngine On
       RewriteCond %{REQUEST_FILENAME} !-f
       RewriteCond %{REQUEST_FILENAME} !-d
       RewriteRule ^ index.html [QSA,L]
   </IfModule>
   ```

5. **Permisos**
   - Archivos: 644
   - Carpetas: 755

6. **URL**
   - `https://tudominio.com/bomberos/`

---

### **OPCIÓN 5: AWS S3 + CloudFront**

#### Ventajas
- ✅ Muy escalable
- ✅ CDN global
- ✅ Performance excelente
- ⚠️ Puede ser costoso

#### Pasos:

1. **Crear Bucket S3**
   - AWS Console
   - S3 → Create bucket
   - Nombre: `bomberos-emergencias`
   - Region: us-east-1

2. **Habilitar Static Hosting**
   - Bucket properties
   - Static website hosting: Enable
   - Index: index.html
   - Error: index.html

3. **Subir Archivos**
   - Upload → Select files
   - Sube todos los archivos
   - Grant public-read

4. **CloudFront (CDN)**
   - CloudFront → Create distribution
   - Origin: S3 bucket
   - Default cache: 3600
   - Default root object: index.html

5. **URL**
   - CloudFront domain
   - Opcionalmente, apunta dominio personalizad

---

## 📋 Preparación Pre-Deployment

### ✅ Revisar Archivos

```bash
# Verificar estructura
ls -la bomberos_sistema/
# Debe mostrar:
# - index.html
# - sw.js
# - .htaccess
# - css/styles.css
# - js/app.js, backup.js, persistence.js
# - assets/images/logo.png
```

### ✅ Verificar Rutas

En `index.html`, asegurate que las rutas sean:
```html
<link rel="stylesheet" href="css/styles.css">
<script src="js/persistence.js"></script>
<script src="js/app.js"></script>
<script src="js/backup.js"></script>
<img src="assets/images/logo.png" class="header-logo-img">
```

### ✅ Service Worker

Verifica que `sw.js` está en la **raíz** del proyecto:
```
/sw.js  ✅ (correcto)
/js/sw.js  ❌ (incorrecto)
```

### ✅ HTTPS

Asegurate que el servidor tenga HTTPS activado.

---

## 🔧 Configuración Post-Deployment

### **PASO 1: Verificar Carga**

```bash
# Desde terminal
curl -I https://tudominio.com/

# Debe mostrar:
# HTTP/1.1 200 OK
# Content-Type: text/html
```

### **PASO 2: Service Worker**

En el navegador:
1. F12 → Application
2. Service Workers
3. Busca tu dominio
4. Estado: "Activated" ✅

### **PASO 3: HTTPS y Seguridad**

- [ ] Padlock 🔒 aparece en URL
- [ ] No hay warnings de seguridad
- [ ] Certificado válido

### **PASO 4: Headers Configurados**

En DevTools → Network → Headers:
```
Cache-Control: max-age=3600
Content-Encoding: gzip
```

---

## 🧪 Test Post-Deployment

### **Test 1: Accesibilidad**
```
URL: https://tudominio.com/
Debe cargar en < 3 segundos
```

### **Test 2: Funcionalidad**
- [ ] Llenar formulario
- [ ] Guardar registro
- [ ] Buscar registro
- [ ] Exportar a Excel
- [ ] Funciona sin internet (Service Worker)

### **Test 3: Performance**
```
PageSpeed: https://pagespeed.web.dev/
Debe ser > 90 en desktop
Debe ser > 85 en móvil
```

### **Test 4: SEO (Opcional)**
```
Lighthouse: En DevTools (F12) → Lighthouse
Ejecutar audit
Verificar que no hay bloqueadores
```

---

## 🔐 Consideraciones de Seguridad

### **HTTPS Obligatorio**
- [x] Todos los sitios deben usar HTTPS
- [x] Redirigir HTTP → HTTPS

```apache
# En .htaccess
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

### **Permisos de Almacenamiento**
- [x] HTTPS requerido para IndexedDB
- [x] HTTPS requerido para Service Workers
- [x] HTTPS requerido para Geolocalización

### **CORS Headers (Si necesario)**
```apache
Header set Access-Control-Allow-Origin "*"
Header set Access-Control-Allow-Methods "GET, POST, OPTIONS"
```

### **Compression**
```apache
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/javascript
</IfModule>
```

---

## 📊 Monitoreo Post-Deployment

### **Error Tracking**
En `js/app.js`, agrega:
```javascript
window.addEventListener('error', function(event) {
    console.error('Error capturado:', event.error);
    // Enviar a servicio de logs
});
```

### **Analytics (Opcional)**
Agrega Google Analytics:
```html
<!-- En index.html, antes de </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### **Status Page**
Herramientas recomendadas:
- Uptime Robot (gratis)
- PagerDuty (pago)
- StatusPage.io (pago)

---

## 🆘 Troubleshooting Común

### **Problema: Service Worker no se registra**
```
Solución:
1. Verificar que sitio está en HTTPS
2. sw.js está en raíz del proyecto
3. No hay errores en console
4. Limpiar caché del navegador
5. Reintentar desde navegador diferente
```

### **Problema: Excel exporta caracteres raros**
```
Solución:
1. Verificar BOM UTF-8 en exportToCsv()
2. El navegador soporta UTF-8
3. Excel abierto con: Archivo → Abrir → UTF-8
```

### **Problema: Datos desaparecen al cambiar de dispositivo**
```
Solución:
1. Exportar como JSON desde dispositivo original
2. Importar en dispositivo nuevo
3. O sincronizar manualmente
4. (Futuro: Sincronización con servidor)
```

### **Problema: Geolocalización no funciona**
```
Solución:
1. Sitio debe estar en HTTPS
2. Navegador debe permitir permisos
3. Dispositivo debe tener GPS
4. Escribir coordenadas manualmente como respaldo
```

---

## 📈 Escalamiento Futuro

### **Fase 2: Backend Sync**
```javascript
// Sincronizar con servidor
POST /api/emergencias
{
    data: registros,
    timestamp: fecha
}
```

### **Fase 3: Base de Datos**
- Firebase Realtime Database
- MongoDB Atlas
- AWS DynamoDB
- PostgreSQL en servidor

### **Fase 4: Autenticación**
- Firebase Authentication
- Auth0
- Cognito (AWS)
- Servidor propio

### **Fase 5: Notificaciones**
- Firebase Cloud Messaging
- Push notifications
- Email alerts

---

## 📞 Support y Recursos

### **Documentación**
- [MDN - Service Workers](https://developer.mozilla.org/es/docs/Web/API/Service_Worker_API)
- [Google - Web.dev](https://web.dev/)
- [Netlify Docs](https://docs.netlify.com/)
- [Vercel Docs](https://vercel.com/docs)

### **Herramientas Útiles**
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [WebPageTest](https://www.webpagetest.org/)
- [SSL Labs](https://www.ssllabs.com/ssltest/)
- [GTmetrix](https://gtmetrix.com/)

### **Comunidades**
- [Stack Overflow](https://stackoverflow.com/questions/tagged/service-worker)
- [GitHub Discussions](https://github.com/orgs/community/discussions)
- [Dev.to](https://dev.to/)

---

## ✅ Checklist Final Deployment

- [ ] Todos los archivos presentes
- [ ] Rutas relativas correctas
- [ ] HTTPS habilitado
- [ ] .htaccess configurado
- [ ] Service Worker registrado
- [ ] IndexedDB funciona
- [ ] Excel exporta correctamente
- [ ] Responsive en móvil
- [ ] Performance OK (PageSpeed > 85)
- [ ] Sin errores en console
- [ ] Documentación actualizada
- [ ] Backups realizados

---

## 🚀 ¡LISTO PARA PRODUCCIÓN!

**Pasos finales:**
1. Elige opción de hosting
2. Configura dominio
3. Sube archivos
4. Verifica funcionamiento
5. Comparte URL con equipo

**Tu Sistema de Gestión de Emergencias está listo para ayudar a Bomberos Colombia en línea.**

---

**Fecha:** 01/04/2026  
**Versión:** 1.0.0  
**Status:** ✅ PRODUCCIÓN  
**Soporte:** El sistema está completamente documentado y listo para despliegue.
