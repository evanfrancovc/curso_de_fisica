# Curso de Física: guía para agentes

Las reglas completas están en el `CLAUDE.md` del repositorio de la página principal (`<usuario>.github.io`, del mismo dueño que este). **Léelo antes de cambiar algo.** La hoja de ruta (`HOJA_DE_RUTA.md`) y el traspaso (`docs/TRASPASO.md`) están en ese mismo repositorio.

## Lo propio de este curso

- Contenido: `lecciones.js` (16 lecciones en 5 grupos; `de` dice de qué país sale cada tema), `preguntas.js` (opción múltiple) y `dibujos/` (un SVG por lección, con el mismo nombre). `ejercicios.js` arma los ejercicios e inventa los problemas con números, `comun/v1/avance.js` de la página principal guarda el avance e `index.html` lo muestra e imprime.
- `explicaciones.js` lleva lo que se aprende antes de practicar. Sus `ejemplos` van en el mismo orden que los tipos de `PROBLEMAS`: si agregas un tipo de problema, agrega su ejemplo. Abre cada enlace antes de ponerlo: gratuito, en español y apto para menores.
- Un solo nivel, 1.º de secundaria, abierto a todos: no lo bloquees según el curso del alumno. Explica cada palabra técnica la primera vez.
- En las preguntas, la respuesta correcta va primero y solo una opción puede ser válida. Su nombre fijo (`medir-01`) guarda el repaso: no lo cambies ni lo repitas.
- Después de cambiar un problema de `ejercicios.js`, genera muchos y comprueba las respuestas de otra forma. Revisa que las hojas no pasen de una página en carta y A4.
- La misma semilla debe dar la misma hoja. Si agregas o cambias ejercicios, avisa que las hojas ya impresas con ese número pueden cambiar.
- El avance vive en `public.progress` con `course = "fisica"`, y en `localStorage` con el prefijo `fisica:`. Si agregas un dato, agrégalo también en `juntar` y `falta` de `comun/v1/avance.js`, y prueba los seis cursos que lo usan.
- La página principal muestra "/16 lecciones leídas" y los nombres de los temas (constante `RONDAS`): si agregas una lección, cámbialos allí también.
- Los elementos y mezclas son de Química, y el universo y los sentidos, de Naturales: aquí solo se mencionan.
- Para calcular se usa 10 N/kg de gravedad; el laboratorio de pesos usa valores más exactos.
- Los experimentos deben ser seguros en casa: nada de enchufes, fuego ni químicos.
- Las preguntas son públicas: sirven para practicar, no para certificados.
- `manual.html` es el manual para quien usa el curso (alumnos y papás); su estilo está en `comun/v1/manual.css` de la página principal. Si cambias un botón, una pantalla o una regla del curso, corrige también el manual. Cabe en dos hojas.

## Lo mínimo, si no puedes abrir las reglas completas

- Habla en español sencillo. "👨" marca lo que decide el papá.
- Este repositorio es público: sin claves secretas, contraseñas, nombres, correos ni datos de usuarios.
- Pregunta antes de cambiar la base de datos, borrar, instalar o publicar. Publica solo lo probado.
- Si aparece una herramienta nueva e importante, propone un material corto para `aprende/` en la página principal (máximo uno por fase).
