# Mar del Plata Dev · Rediseño de las secciones públicas

## Qué encontré al recorrer el sitio

Llegar desde un enlace a una guía de estudio, una nota de prensa o una empresa era fácil. Encontrar el próximo paso era más difícil. El menú móvil recortaba la lista de destinos y el de escritorio dejaba buena parte de la ciudad detrás de la búsqueda. En Red, dos filtros cambiaban de aspecto aunque la lista siguiera igual. En Prensa, una misma nota podía ocupar varias tarjetas.

Organicé el sitio alrededor de las tareas que trae cada visitante. Conservé la identidad Piedra, la tipografía de la portada y las fotografías locales del repositorio. Las guías tienen capítulos, los directorios tienen filtros y los archivos priorizan la fecha y la fuente. La información sigue saliendo de los contenidos y servicios existentes.

## Qué cambió

### Cómo moverte entre secciones

- **Explorar** abre un índice desde la portada y las páginas públicas con encabezado compartido. Reúne comunidad, formación y trabajo, ciudad y recursos. Se recorre con teclado y se cierra con Escape. El pie ofrece los mismos destinos, un cambio de tema y un acceso para volver arriba.
- **Inicio** da acceso a la inscripción o al calendario, al WhatsApp de la comunidad y, en escritorio, a proyectos, primer trabajo y estudios. La agenda móvil deja cambiar entre próximos y pasados. El buscador muestra las secciones antes de escribir y reconoce las fechas de los eventos.
- **Accesibilidad**. Sumé un salto al contenido en el marco público, indicadores de sección activa, etiquetas de controles, resultados anunciados al filtrar y desplazamiento cuando el panel de inicio supera el alto disponible.

### Agenda, prensa y lecturas

- **Eventos** destaca la próxima fecha y muestra el año en cada tarjeta. El archivo reúne encuentros anteriores de la comunidad y la ciudad en orden cronológico inverso. Se puede buscar por nombre, sede, anfitrión o mes y combinar la búsqueda con la categoría.
- **Prensa** muestra cada nota una vez y permite cruzar tema, texto y medio. Los enlaces anteriores con fragmento de tema siguen funcionando. La etiqueta Archivo indica cuándo hay una copia disponible.
- **Blog** presenta las lecturas en filas con fecha, fuente, autor cuando figura y extracto completo. El enlace indica a qué publicación lleva.

### Ciudad y empresas

- **Qué hacer, Estudiar, Vivir, Trabajar e Invertir** comparten una apertura fotográfica, un índice con enlaces a cada capítulo y accesos a las otras guías. Los capítulos quedan disponibles desde el HTML inicial. Quité esperas de animación y elementos main anidados.
- **Qué hacer y Estudiar** permiten buscar lugares, actividades, instituciones y carreras sin depender de las tildes. Conservé los enlaces, las fuentes y las preguntas frecuentes.
- **Empresas** permite combinar texto, ubicación, sector y exportación de servicios. Se puede ordenar por nombre o recuperar el orden original. Las fichas conservan el acceso a la fuente y los datos disponibles.

### Participar y buscar trabajo

- **Proyectos y Red** comparten un directorio con búsqueda y filtro de estado. Abrir la ficha, ver el código y probar una demo son acciones separadas. Las vistas de desarrollo identifican los datos de prueba. Proyectos, Ideas y Módulos distinguen una consulta fallida de una lista vacía y permiten reintentar.
- **Ideas** filtra por autor o por los seguimientos de la cuenta. Las opciones personales aparecen cuando hay sesión.
- **Primer trabajo** muestra el avance guardado en el navegador y permite retomar el plan. Agrupé los recursos por tarea, desde preparar el CV hasta practicar una entrevista y buscar oportunidades.
- **Bolsa** permite buscar por texto y tecnología dentro de los avisos accesibles a la cuenta. Quien llega sin sesión puede ir a los simuladores, el plan o el directorio de empresas.
- **Reglamento y Código de conducta** conservan las pautas de convivencia y acercan los canales de ayuda al inicio del recorrido.

### Implementación

Usé los componentes y tokens del proyecto. Los enlaces del índice y los directorios extensos evitan precargar todas las rutas. Las búsquedas locales filtran los datos ya recibidos. Corregí un comentario roto en la hoja global y habilité las extensiones de TypeScript en las importaciones de las pruebas con emisión desactivada. Agregué `npm test` para correr juntas las pruebas del middleware y las búsquedas.

## Ideas que quedan para otra iteración

1. **Compartir una búsqueda.** Guardar filtros de ciudad, carrera o empresa en la URL y recuperar la posición al volver de una ficha. Mantener las consultas personales de empleo fuera de los enlaces compartidos.
2. **Calendario personal.** Permitir descargar un encuentro en formato iCalendar cuando haya fecha, zona horaria y duración confirmadas. Probar qué pasa si cambia el horario.
3. **Fotografía de la comunidad.** Producir una selección específica para cada guía con permisos de uso, encuadres de celular y créditos. En esta versión reutilicé las imágenes locales disponibles.
4. **Pruebas con cuentas.** Preparar un entorno aislado para seguir y dejar de seguir ideas, publicar avisos, revisar permisos y probar el mapa con datos autorizados.
5. **Medición.** Comparar LCP e INP en conexiones móviles equivalentes y probar con lectores de pantalla los cambios de foco entre índice, buscador y fichas. No medí una mejora cuantitativa de rendimiento.

## Cómo lo verifiqué

- Corrí `npm run lint`, `npm run build`, `npx tsc --noEmit`, `npm test`, `npm run verify:events`, `npm run verify:prensa` y `git diff --check`. Quedan advertencias previas de lint.
- Recorrí 27 rutas de la compilación de producción en Chromium a 375 y 1280 píxeles. Revisé además la portada, fichas de empresa y prensa, el directorio de primer trabajo y la vista de proyectos personales.
- Probé el índice con teclado, la vuelta del foco al cerrarlo, la pestaña Comunidad, el acceso directo por tema de prensa, la limpieza de filtros, la navegación a una empresa y la persistencia del avance al salir y volver al plan.
- Revisé ambos temas. El tema claro reveló un problema de contraste en las fotos de Eventos y Prensa y en los íconos de la barra de Red. Corregí los colores afectados.
- Hice las pruebas sin credenciales reales de Supabase. Verifiqué los estados sin sesión y de error. Quedan sin validar las operaciones con cuentas reales, las consultas personalizadas y los datos remotos del mapa. No hice publicaciones, cambios de esquema ni escrituras en producción.
