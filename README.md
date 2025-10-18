# CinePlus - Plataforma de Cartelera y Renta de Películas

**Nombre:** Darwin Mendoza  
**Carrera:** Software  
**Universidad:** Universidad Politécnica Salesiana    
**Materia:** Aplicaciones Web   
**Correo:** dmendozas@est.ups.edu.ec  

## Descripción del Proyecto ##  
CinePlus es una aplicación web interactiva desarrollada con HTML5, CSS3, Bootstrap 5 y JQuery que permite a los usuarios:  
- Consultar películas en cartelera con información detallada.  
- Ver tráileres en modales interactivos.    
- Leer y calificar reseñas de otras películas.  
- Rentar películas con cálculo automático de costos.  
- Enviar mensajes de contacto con validación completa.  
- Disfrutar de una interfaz moderna y responsive.  

## Funcionalidades Implementadas ##  
### 1. Gestión de Películas ###  
- Estructura JSON personalizada con datos completos.  
- Carga dinámica de peliculas mediante AJAX.  
- Información incluye: ID, título, géneros, sinopsis, imágenes, traileres y precios.  
- Diferentes fechas de estreno para probar lógica dinámica.  
### 2. Sistema de Precios Dinámico ###  
- Badge automático que muestra estado de la película:  
  - **Próximo Estreno:** Para películas no estrenadas.  
  - **Estreno:** Para películas estrenadas hace menos de 30 días.  
  - **En Cartelera:** Para películas de más de 30 días.  
- Cálculo automático de precio según estado actual.  
### 3. Experiencia de Carga ###  
- Spinner de Bootstrap durante 5 segundos.  
- Simulación AJAX con setTimeout.  
- Animación fadeInUp al mostrar películas.  
- Delay escalonado dinámico entre tarjetas.  
### 4. Sistema de Reseñas ###  
- Reseñas distribuidas (3-5 por película).  
- Calificaciones de 1 a 5 estrellas.  
- Visualización de estrellas dinámicas.  
- Manejo especial para películas futuras.  
- Carga desde archivo reseñas.json.  
### 5. Gestión de Tráileres ###  
- Botón "Ver Tráiler" en cada tarjeta.  
- Modal de Bootstrap para reproducción.  
- Limpieza automática del iframe al cerrar.  
### 6. Formulario de Renta ###  
- Selección múltiple de películas.  
- Opción de número de días ajustable.  
- Tres formas de pago disponibles.  
- Cálculo automático del total.  
- Modal de confirmación con resumen.  
### 7. Validación de Contacto ###   
- **Nombre:** mínimo 3 caracteres, solo letras.  
- **Email:** validación de formato.  
- **Teléfono:** exactamente 10 dígitos.  
- **Mensaje:** entre 20 y 50 caracteres.  
- Contador de caracteres en tiempo real.  
- Mensajes de error personalizados.  
- Validación visual (bordes rojo/verde).  
### 8. Persistencia de Datos ###  
- Alerta de bienvenida única con localStorage.  
- Almacenamiento de preferencias de usuario.  
### 9. Diseño Responsivo ###  
- Bootstrap 5 para adaptabilidad.  
- Menú hamburguesa.  
- Grid system responsivo.  
- Optimizado para desktop, tablet y móvil.  
### 10. Tema Visual Personalizado ###  
- Google Fonts: Poppins (títulos) y Roboto (contenido).  
- Paleta de colores y profesional.  
- Footer sticky (siempre al fondo).  
- Barra de navegación con página activa marcada.  
- Espacio y márgenes mejorados.  
- Efectos hover y transiciones suaves.  
- Sombras y bordes redondeados.  

## Requisitos Técnicos ##  
### Tecnologías Utilizadas ###  
- **Frontend:** HTML5, CSS3, JavaScript (ES6+).  
- **Framework:** Bootstrap 5.3.2.  
- **Librerías:** JQuery 3.6.4.  
- **Tipografía:** Google Fonts.    
- **Datos:** JSON (AJAX).  
- **Almacenamiento:** localStorage.  
### Navegadores Compatibles ###
- Chrome 90+.  
- Firefox 88+.  
- Safari 14+.  
- Edge 90+.  

## Estructura del Proyecto ##  
      >css  
        style.css
      >data
        peliculas.json
        reseñas.json
      >img
        50-primeras-citas.jpg
        avatar-3.jpg  
        avengers-endagame.jpg  
        batman-caballero-de-la-noche.webp
        dune.jpg  
        forrest-gump.jpg  
        harry-potter-y-las-reliquias-de-la-muerte-2.jpg
        los-ilusionistas-3.jpg
        oppenheimer.jpg
        rocky-4.jpg
        telefono-negro-2.jpg
        tron-ares.jpg
      >js
        app.js
        renta.js
      >pages
        contacto.html
        detalle.html
        renta.html
      index.html
      README.md

## Instrucciones de Uso ##
### 1. Descarga e Instalación ###
       git clone https://github.com/DarwinMendoza7/ProyectoPeliculas.git  

### 2. Ejecución ###
Abrir index.html directamente en el navegador.  

### 3. Funcionalidades Principales ###  
**En la Página Principal**  
- Espera 5 segundos para ver la carga de películas.  
- Haz clic en "Ver Tráiler" para reproducir videos.  
- Haz clic en "Ver más" para ir a detalles.  

**En detalles de Película**  
- Lee las reseñas con sus calificaciones.  
- Observa el badge de estado y precio actualizado.  
- Para películas futuras, verás mensaje "Próximamente".  

**En Renta de Películas**  
- Selecciona una o más películas.  
- Ajusta días de renta (1-30).  
- Elige forma de pago.  
- Completa datos personales.  
- Revisa el resumen en el modal.  
  
**En Contacto**  
- Completa todos los campos obligatorios.  
- Escribe un mensaje de 20-50 caracteres.  
- Observa validación en tiempo real.  
- Recibirás confirmación al enviar.   

## Características Adicionales ##  
### Animaciones ###  
- Fade-In suave al cargar películas.  
- Hover effects en tarjetas.  
- Transiciones suaves en botones.  
- Auto-scroll a errores de formulario.  
### Accesibilidad ###  
- Etiquetas semánticas HTML5.  
- Aria labels en elementos interactivos.  
- Contraste adecuado en colores.  
- Validación accesible de formularios.  
### Performance ###  
- Carga eficiente con AJAX.  
- Minimización de requests.  
- Caching con localStorage.  
- Imagen optimizada con object-fit.  

## Consideraciones Importantes ##  
### Datos de Prueba ###  
- Las películas tienen fechas de estreno variadas para probar la lógica.  
- Avatar 3: Fuego y Cenizas y Los Ilusionistas 3 muestran mensaje "Próximamente" por estrenarse en los próximos meses del 2025.  
### Compatibilidad ###  
- Requiere JavaScript habilitado.  
- LocalStorage debe estar disponible.  
- Conexión a Google Fonts para tipografía.  

## Licencia ##
Proyecto educativo desarrollado para fines académicos.  











