# Sistema de Gestión de Emergencias - Bomberos Colombia

Este es un sistema web sencillo para el registro y seguimiento de emergencias atendidas por los Bomberos de Colombia.

## Características

- Ingreso de datos de emergencias con todos los campos requeridos
- Clasificación por tipo de incidente (incendios, explosiones, inspecciones, despeje vial, control de hidrocarburos, control de abejas, accidentes de tránsito, atención a pacientes, rescate, fugas, derrames, deslizamiento, desfiles, simulacros, suministro de agua, entrega de ayudas, censos)
- Registro de información detallada: fecha, hora, municipio, entidad que apoya, datos del paciente afectado, ubicación y observaciones
- Visualización, edición y eliminación de registros
- Almacenamiento en base de datos local del navegador usando IndexedDB (no requiere servidor)
- Interfaz responsiva que funciona en computadoras, tabletas y smartphones

## Cómo usar

1. Abra el archivo `index.html` en cualquier navegador web moderno
2. Use el menú superior para navegar entre:
   - **Ingreso de Emergencias**: Para registrar nuevas emergencias
   - **Ver Registros**: Para consultar, editar o eliminar emergencias existentes
3. Complete todos los campos obligatorios marcados en el formulario de ingreso
4. Guarde la emergencia y podrá verla en la lista de registros
5. Desde la lista de registros puede:
   - Ver detalles completos de una emergencia
   - Editar una emergencia existente
   - Eliminar una emergencia

## Requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge, etc.)
- JavaScript habilitado
- Conexión a internet no requerida (funciona totalmente offline)

## Personalización

Si necesita adaptar el sistema a requisitos específicos:

1. Modificar tipos de incidente: Edite las opciones en el `<select id="tipo-incidente">` en `index.html`
2. Cambiar estilos: Modifique el archivo `css/styles.css`
3. Añadir funcionalidades: Edite el archivo `js/app.js`

## Notas importantes

- Los datos se almacenan únicamente en la base de datos local del navegador donde se ingresan
- Si borra los datos del navegador o usa un diferente navegador, perderá los registros
- Para un sistema de producción con múltiples usuarios, se recomendaría migrar a una solución con base de datos centralizada

---
Desarrollado para los Bomberos de Colombia - Marzo 2026
