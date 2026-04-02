# ❓ Preguntas Frecuentes (FAQ) - Sistema de Gestión de Emergencias

## 🎯 General

### P: ¿Cómo entro al sistema?
**R:** Simplemente abre el archivo `index.html` en tu navegador. No requiere internet después de la primera carga.

### P: ¿Es seguro guardar datos aquí?
**R:** Sí. Los datos se guardan en la base de datos del navegador (IndexedDB) con triple redundancia:
- Almacenamiento principal (IndexedDB)
- Respaldo 1 (IndexedDB backup)
- Respaldo 2 (LocalStorage)

Incluso si el navegador se reinicia, los datos persisten.

### P: ¿Funciona sin internet?
**R:** Sí. El sistema funciona completamente offline. Se sincroniza cuando hay conexión.

### P: ¿Puedo usar en móvil?
**R:** Sí. El diseño es completamente responsive para teléfonos, tablets y computadoras.

---

## 📝 Formulario

### P: ¿Campos obligatorios?
**R:** Sí, hay validación. Los campos requeridos están marcados con asterisco (*). Debes llenarlos antes de guardar.

### P: ¿Puedo editar un registro después de guardarlo?
**R:** Sí. Busca por "Código de Emergencia" y haz click en el registro. Se cargará en el formulario y podrás editar.

### P: ¿Cómo copio la dirección anterior?
**R:** Marca el checkbox "Copiar último registro", luego haz click en "Limpiar Formulario". Se cargarán los datos del último registro.

### P: ¿Puedo borrar un registro?
**R:** Sí, pero con precaución. Busca el registro y usa el botón rojo. Se pedirá confirmación.

### P: ¿Se guarda automáticamente?
**R:** No, debes hacer click en "💾 Guardar Emergencia". Cuando veas "Emergencia guardada con éxito" significa que está guardado.

---

## 🔍 Búsqueda y Filtrado

### P: ¿Cómo encuentro un registro?
**R:** Hay 3 formas:
1. Por **Código de Emergencia** - búsqueda exacta
2. Por **Tipo de Incidente** - dropdown de filtro
3. Ver **Todos los Registros** - lista completa

### P: ¿Puedo filtrar por fecha?
**R:** No actualmente, pero puedes exportar a Excel y filtrar allá.

### P: ¿La búsqueda es case-sensitive?
**R:** No, puedes usar mayúsculas o minúsculas indistintamente.

---

## 📊 Exportación a Excel

### P: ¿Cómo exporto los datos?
**R:** Hay 2 opciones en el menú:
1. **Exportar a Excel** - todos los registros
2. **Exportar por Mes** - selecciona año y mes

### P: ¿Qué formato tiene el archivo?
**R:** CSV (Comma-Separated Values). Compatible con:
- Excel (Windows y Mac)
- Google Sheets
- LibreOffice Calc
- Cualquier hoja de cálculo

### P: ¿Por qué aparecen comillas en Excel?
**R:** Es normal en CSV. Las comillas protegen los datos. En Excel se ven normales.

### P: ¿Incluye encabezados?
**R:** Sí. La primera fila tiene los nombres de todas las columnas.

### P: ¿Trae los totales?
**R:** Sí. Al final del archivo aparece:
- Total de Registros
- Total de Afectados
- Fecha de Exportación

### P: ¿En qué carpeta se descarga?
**R:** En tu carpeta de **Descargas** por defecto (según tu navegador).

### P: ¿Puedo enviar el archivo por email?
**R:** Sí, es un archivo de texto CSV, puedes compartirlo normalmente.

---

## 💾 Almacenamiento y Copia de Seguridad

### P: ¿Se pierden los datos si cierto el navegador?
**R:** No. Los datos se guardan en IndexedDB. Se mantienen hasta que los borres manualmente.

### P: ¿Puedo hacer respaldo de los datos?
**R:** Sí. Usa la opción de menu:
- **Exportar Respaldo (JSON)** - descarga un archivo de respaldo
- **Importar Respaldo (JSON)** - restaura desde un archivo

### P: ¿Cuánto espacio tengo disponible?
**R:** IndexedDB típicamente ofrece 50-100 MB por sitio. Es suficiente para miles de registros.

### P: ¿Se sincroniza con otros dispositivos?
**R:** No automáticamente. Cada dispositivo tiene su propia base de datos. Para sincronizar, exporta de uno e importa en otro.

---

## 🗺️ Geolocalización

### P: ¿Cómo obtengo latitud y longitud?
**R:** Tienes 2 opciones:
1. **Copiar Mi Ubicación** - usa GPS del dispositivo
2. Escribi manualmente: formato Lat: 4.7110, Lon: -74.0721

### P: ¿Funciona en móvil?
**R:** Sí, pero el móvil debe darle permisos de ubicación a tu navegador.

### P: ¿Por qué no funciona "Copiar Mi Ubicación"?
**R:** Posibles razones:
- El navegador no tiene permisos de GPS
- La señal GPS es débil
- El servidor debe tener HTTPS
- Denegaste permisos en el navegador

### P: ¿Qué hago si no tengo GPS?
**R:** Escribe las coordenadas manualmente (puedes usar Google Maps para obtenerlas).

### P: ¿Formato de coordenadas?
**R:** Ejemplo para Bogotá:
- Latitud: 4.7110
- Longitud: -74.0721

Longitud de Bogotá es NEGATIVA (oeste).

---

## 🖨️ Otros Formatos de Exportación

### P: ¿Puedo exportar a PDF?
**R:** Sí, el sistema tiene opción de generar PDF con los detalles del registro.

### P: ¿Puedo exportar como imagen (PNG)?
**R:** Sí, puedes generar una captura en formato PNG.

### P: ¿Qué hay con el backup JSON?
**R:** JSON es un formato de respaldo interno. Contiene TODOS los datos. Úsalo para:
- Respaldo manual
- Migración entre dispositivos
- Análisis posterior

---

## 🎨 Interfaz y Visualización

### P: ¿Por qué el logo aparece tan grande?
**R:** Está diseñado así para máxima visibilidad. En dispositivos más pequeños se reduce automáticamente.

### P: ¿Puedo cambiar los colores?
**R:** No desde la interfaz, pero están en el archivo `css/styles.css` si necesitas personalizar.

### P: ¿Qué es la hora que aparece arriba?
**R:** Es la fecha y hora actual del sistema. Se actualiza cada segundo. Útil para registrar cuándo se hace la entrada.

### P: ¿Cómo hago zoom?
**R:** Usa Ctrl+Más (+) para aumentar, Ctrl+Menos (-) para reducir, Ctrl+0 para resetear.

### P: ¿Qué es el símbolo ⚠️?
**R:** Significa alerta o advertencia. Úsalo para situaciones de riesgo elevado.

---

## ⚙️ Configuración y Mejoras

### P: ¿dónde se guardan los datos exactamente?
**R:** En la categoría "IndexedDB" del navegador:
- Abre DevTools (F12)
- Ve a Application
- Expand IndexedDB
- Busca tu dominio

### P: ¿Puedo ver todos los datos guardados?
**R:** Sí en DevTools (F12) → Application → IndexedDB → ver todas las bases de datos.

### P: ¿Se actualizan automáticamente?
**R:** La tabla de emergencias se actualiza cuando:
- Guardas un nuevo registro
- Editas un registro existente
- Buscas por código
- Filtras por tipo

### P: ¿Qué es Service Worker?
**R:** Es un programa que permite que el sitio funcione sin internet. Maneja:
- Caché de archivos
- Sincronización en background
- Ofimática offline

---

## 📱 Dispositivos Específicos

### P: ¿Funciona en iPhone?
**R:** Sí. Safari soporta IndexedDB y Service Workers. iOS 14+.

### P: ¿Funciona en Android?
**R:** Sí. Chrome, Firefox y otros navegadores lo soportan.

### P: ¿Funciona en iPad?
**R:** Sí. Diseño totalmente responsive.

### P: ¿Y en tablets?
**R:** Sí. Se adapta al tamaño por media queries (768px breakpoint).

---

## 🔐 Seguridad

### P: ¿Are mis datos encriptados?
**R:** Los datos en IndexedDB están en el navegador. Para máxima seguridad:
- Usa HTTPS cuando se despliegue en servidor
- No compartas credenciales
- Usa contraseña en Windows/Mac
- Revisa permisos del navegador

### P: ¿Puedo estar seguro de que nadie ve mis datos?
**R:** Los datos están locales en tu dispositivo. Si alguien tiene acceso físico a tu PC, puede acceder a DevTools y ver IndexedDB.

### P: ¿Hay validación de datos?
**R:** Sí. Validaciones de:
- Campos requerid
- Formato de fechas
- Formato de números
- Caracteres especiales escapados

### P: ¿Qué pasa si hay un error?
**R:** El sistema hace log en console (F12) con detalles del error. Contacta al soporte con esa información.

---

## 🐛 Problemas Comunes y Soluciones

### P: El sistema se siente lento
**R:** Posibles soluciones:
1. Borra datos antiguos (exporta primero)
2. Limpia caché del navegador
3. Reinicia el navegador
4. Prueba en otro navegador

### P: Los datos desaparecieron
**R:** Triple redundancia debería protegerte. Pero si pasó:
1. Importa desde JSON respaldo (si tienes)
2. Verifica en IndexedDB (DevTools → Application)
3. consulta logs (DevTools → Console)

### P: No puedo guardar
**R:** Verifica:
1. Todos los campos obligatorios tienen datos
2. Navegador tiene permiso de almacenamiento
3. No se quedó sin espacio en disco
4. Revisa errores en console (F12)

### P: El map no muestra
**R:** Posibles razones:
1. Falta conexión a internet (leaflet.js)
2. Las coordenadas son inválidas
3. Format de coordenadas incorrecto

### P: Excel muestra caracteres raros
**R:** Abre Excel así:
- **Archivo → Abrir → CSV**
- En el asistente selecciona **UTF-8**
- Click **Siguiente → Finalizar**

---

## 📞 Contacto y Soporte

### P: ¿Dónde reporto un error?
**R:** 
1. Abre DevTools (F12)
2. Ve a Console
3. Copia el mensaje de error
4. Reporta con:
   - Error exacto
   - Qué estabas haciendo
   - Navegador y versión
   - Sistema operativo

### P: ¿Hay documentación técnica?
**R:** Sí, hay varios archivos:
- **PERSISTENCIA.md** - Almacenamiento
- **GUIA_EXCEL.md** - Exportación
- **MEJORAS_EXCEL.md** - Mejoras técnicas
- **RESUMEN_EJECUTIVO.md** - Overview completo

### P: ¿Se pueden integrar más funciones?
**R:** Sí, el sistema es extensible. Temas posibles:
- Autenticación de usuarios
- Sincronización en nube
- Reportes avanzados
- Notificaciones push
- Móvil app nativa

---

## ✨ Tips y Trucos

### Tip 1: Búsqueda rápida
Memoriza códigos comunes para búsqueda instantánea.

### Tip 2: Exportar regularmente
Haz backups semanales en JSON para proteger datos.

### Tip 3: Limpiar periódicamente
Elimina registros muy antiguos para mantener BD rápida.

### Tip 4: Usar el resumen
El resumen al exportar trae totales útiles para reportes.

### Tip 5: Offline preparado
Antes de ir a una emergencia, sincroniza datos en el móvil.

---

## 📚 Recursos

- [MDN - IndexedDB](https://developer.mozilla.org/es/docs/Web/API/IndexedDB_API)
- [Google - Service Workers](https://developers.google.com/web/fundamentals/primers/service-workers)
- [W3C - CSV](https://www.w3.org/TR/csv-dbf/)
- [OWASP - Seguridad Web](https://owasp.org/)

---

**¿Preguntas adicionales?** Revisa los otros archivos de documentación o contacta al equipo de desarrollo.

**Versión:** 1.0.0  
**Última actualización:** 01/04/2026  
**Estado:** ✅ Completamente operativo
