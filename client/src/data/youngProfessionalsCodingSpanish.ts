import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type CodingActivityCopy = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

export const CODING_ACTIVITY_ES: Record<
  AgeGroupId,
  readonly CodingActivityCopy[]
> = {
  "5-7": [
    {
      title: "El robot de las flechas",
      goal: "Secuencias e instrucciones",
      task: "Dibuja una cuadrícula de 4 × 4 casillas. Elige un juguete como robot y otro como meta. Prepara flechas para avanzar, girar a la derecha y a la izquierda; después, crea y prueba un recorrido.",
      hint: "Da una instrucción cada vez. Si el robot se equivoca, cambia solo una flecha.",
    },
    {
      title: "El suelo es lava",
      goal: "Planificación y corrección",
      task: "Observa la cuadrícula con casillas de lava. Programa una ruta segura hasta la estrella; luego prueba otra secuencia y corrígela sin tocar la lava.",
      hint: "Sigue el borde izquierdo hacia arriba y después cruza por el borde superior.",
    },
    {
      title: "Una historia en tres instrucciones",
      goal: "Orden de las acciones",
      task: "Elige un personaje y cuenta qué hace al principio, en medio y al final. Representa las tres acciones con dibujos o bloques de ScratchJr.",
      hint: "Cambia de lugar una acción y comprueba cómo cambia la historia.",
    },
    {
      title: "El personaje se mueve",
      goal: "Evento de inicio y movimiento",
      task: "En ScratchJr, elige un fondo y un personaje. Añade un bloque de inicio y bloques de movimiento para acercarlo a un objeto.",
      hint: "Empieza con pocos pasos y observa la posición final.",
    },
    {
      title: "Repite el baile",
      goal: "Repetición",
      task: "Crea un baile con dos movimientos diferentes. Usa el bloque Repetir para ejecutar la secuencia tres veces y compárala con la versión sin ciclo.",
      hint: "Dentro de Repetir, coloca solo los movimientos que quieras volver a hacer.",
    },
    {
      title: "La carrera de las tortugas",
      goal: "Comparar parámetros",
      task: "Elige dos personajes y prepara una carrera corta. Cambia la distancia que recorre cada uno y observa cuál llega primero.",
      hint: "Cambia un número cada vez para entender su efecto.",
    },
    {
      title: "Grande, pequeño, invisible",
      goal: "Aspecto y secuencia",
      task: "Cambia el tamaño de un personaje: pequeño, grande y otra vez pequeño. Añade una pausa entre las acciones.",
      hint: "Comprueba que la secuencia empiece desde el principio cada vez.",
    },
    {
      title: "Estrellas sonoras",
      goal: "Eventos al tocar",
      task: "Añade tres estrellas a la escena. Programa cada una para que reaccione al tocarla con un sonido o movimiento diferente.",
      hint: "Prueba cada estrella por separado antes de probarlas todas juntas.",
    },
    {
      title: "Un encuentro en el espacio",
      goal: "Eventos e interacción",
      task: "Haz que un cohete se mueva hacia un planeta. Cuando se encuentren, haz girar el planeta o muestra un mensaje.",
      hint: "Primero consigue que se encuentren y después añade el efecto.",
    },
    {
      title: "El mensaje de color",
      goal: "Comunicación entre personajes",
      task: "Haz que un personaje envíe un mensaje de color y programa a otro para que reaccione al recibirlo.",
      hint: "Los bloques de envío y recepción deben usar el mismo color.",
    },
    {
      title: "Una puerta, dos escenas",
      goal: "Secuencia narrativa",
      task: "Crea dos páginas. En la primera, el personaje llega a una puerta. En la segunda, entra en una habitación nueva y saluda.",
      hint: "Decide qué debe ocurrir antes de pasar a la segunda página.",
    },
    {
      title: "La voz del personaje",
      goal: "Audio y narración",
      task: "Graba una frase breve para un personaje e inclúyela en el momento adecuado de la historia. Pide a una persona adulta que te ayude con los permisos del micrófono.",
      hint: "Graba una frase sencilla; no digas tu nombre completo ni datos personales.",
    },
    {
      title: "Peces en movimiento",
      goal: "Ciclos continuos",
      task: "Crea un acuario con dos peces que se muevan repitiendo una secuencia. Añade una forma sencilla de detener o reiniciar la escena.",
      hint: "Usa un ciclo infinito solo para una acción que deba continuar.",
    },
    {
      title: "El laberinto amable",
      goal: "Precisión y depuración",
      task: "Dibuja un laberinto con pocos pasillos. Programa al personaje para llegar a la salida, prueba la ruta y corrige los pasos que lo hacen chocar con una pared.",
      hint: "Si se atasca, vuelve al último punto correcto y cambia la instrucción siguiente.",
    },
    {
      title: "Atrapa la estrella",
      goal: "Diseñar una regla de juego",
      task: "Crea un juego sencillo: el personaje se mueve hacia una estrella y celebra cuando la toca. Prueba la regla más de una vez.",
      hint: "Crea una regla cada vez: movimiento, encuentro con la estrella y celebración.",
    },
    {
      title: "Proyecto: mi juego",
      goal: "Diseño y prueba",
      task: "Dibuja una pantalla con un protagonista, una meta y dos objetos. Construye la escena, juega y explica a una persona adulta cómo se gana.",
      hint: "Los niños pequeños deben realizar esta actividad junto con una persona adulta.",
    },
  ],
  "8-10": [
    {
      title: "Explora las coordenadas",
      goal: "Coordenadas X e Y",
      task: "En Scratch, crea un objeto y colócalo en el centro y luego en cada una de las cuatro esquinas usando coordenadas. Etiqueta cada posición.",
      hint: "Cambia una coordenada cada vez y observa hacia dónde se mueve el objeto.",
    },
    {
      title: "Una animación fluida",
      goal: "Ciclos y disfraces",
      task: "Alterna dos disfraces de un objeto dentro de un ciclo y añade una pausa breve. Ajusta el tiempo hasta que el movimiento parezca natural.",
      hint: "Sin una pausa, el ciclo puede ir demasiado rápido para verlo.",
    },
    {
      title: "Controles del teclado",
      goal: "Eventos y entrada",
      task: "Crea un personaje que se controle con las flechas. Añade límites para que no salga de la pantalla.",
      hint: "Prueba primero una dirección y luego aplica la misma idea a las demás.",
    },
    {
      title: "La pared invisible",
      goal: "Condiciones",
      task: "Dibuja un laberinto de colores. Si el personaje toca una pared, haz que vuelva al punto anterior o al inicio.",
      hint: "Prueba la detección de colisiones antes de terminar todo el laberinto.",
    },
    {
      title: "Un botón de efectos",
      goal: "Eventos y aspecto",
      task: "Añade un botón que cambie el color y el tamaño de un objeto al hacer clic. Añade un segundo clic para restaurar su aspecto.",
      hint: "Restablece los efectos cuando empiece el proyecto.",
    },
    {
      title: "El personaje hace una pregunta",
      goal: "Entrada y respuestas",
      task: "Haz que el personaje pregunte qué animal gusta más y usa la respuesta para crear una frase. Para probarlo, usa respuestas inventadas.",
      hint: "No recopiles nombres reales, datos de contacto ni información personal.",
    },
    {
      title: "Puntos por la manzana",
      goal: "Variables",
      task: "Crea una variable llamada Puntos que empiece en cero y aumente cuando el jugador toque una manzana. Añade una pantalla final al llegar a cinco puntos.",
      hint: "Reinicia la puntuación cuando vuelva a empezar el juego.",
    },
    {
      title: "El temporizador del juego",
      goal: "Tiempo y condiciones",
      task: "Añade una cuenta atrás de 30 segundos. Cuando termine, detén el movimiento y muestra la puntuación.",
      hint: "Inicia el temporizador al empezar, no solo cuando aparezca el mensaje final.",
    },
    {
      title: "Clones que caen",
      goal: "Repetición y objetos",
      task: "Haz que aparezcan copias de estrellas desde arriba a intervalos regulares. Elimina cada estrella al llegar abajo.",
      hint: "Elimina las copias que ya no se ven para que no llenen el juego.",
    },
    {
      title: "Un cuestionario de dos preguntas",
      goal: "Mensajes y condiciones",
      task: "Crea un cuestionario con dos preguntas de opción múltiple. Muestra una respuesta distinta según si la elección es correcta y actualiza la puntuación.",
      hint: "Inventa las preguntas y no pidas información personal al jugador.",
    },
    {
      title: "Mensajes entre objetos",
      goal: "Coordinar eventos",
      task: "Haz que un objeto envíe un mensaje al llegar a la meta; otro objeto debe reaccionar mostrando una frase.",
      hint: "Usa nombres claros para los mensajes y comprueba que el envío y la recepción coincidan.",
    },
    {
      title: "Un sonido en el momento justo",
      goal: "Eventos y secuencias",
      task: "Añade un sonido al inicio y otro al completar el juego, pero ninguno durante el movimiento. Comprueba que los eventos sean distintos.",
      hint: "Usa sonidos de la biblioteca de la aplicación o grabaciones autorizadas por una persona adulta.",
    },
    {
      title: "El laberinto por niveles",
      goal: "Diseño modular",
      task: "Crea dos niveles con dificultad creciente. Cuando el jugador llegue a la salida del primero, pasa al segundo.",
      hint: "Devuelve el personaje a su posición inicial en cada nivel.",
    },
    {
      title: "Detective de errores",
      goal: "Depuración",
      task: "Duplica un proyecto pequeño e introduce un error inofensivo, como que la puntuación aumente dos veces. Encuentra y corrige el bloque responsable.",
      hint: "Observa qué ocurre, plantea una hipótesis y prueba un cambio cada vez.",
    },
    {
      title: "Proyecto: atrapa objetos",
      goal: "Combinar conceptos",
      task: "Construye un juego con controles, objetos que recoger, puntuación y una condición de finalización. Escribe las reglas y pide a alguien que lo pruebe.",
      hint: "Primero crea la versión mínima que funcione; añade efectos cuando las reglas estén listas.",
    },
    {
      title: "Proyecto: versión 2",
      goal: "Pruebas y mejoras",
      task: "Pide a alguien que pruebe el juego. Anota un problema, corrígelo y compara la primera versión con la actualizada.",
      hint: "Pide opiniones sobre el juego; no recopiles datos personales de quien lo pruebe.",
    },
  ],
  "11-13": [
    {
      title: "Entrada y salida",
      goal: "Variables y conversiones",
      task: "Escribe un programa de Python que pida un número e imprima su doble y su triple. Gestiona la entrada numérica y prueba también una entrada no válida.",
      hint: "input() devuelve texto: convierte el valor y gestiona ValueError.",
    },
    {
      title: "Conversor de unidades",
      goal: "Operadores y funciones",
      task: "Crea una función para convertir kilómetros en metros y otra para convertir minutos en segundos. Añade tres pruebas con resultados esperados.",
      hint: "Pon un nombre descriptivo a cada función y devuelve el resultado.",
    },
    {
      title: "Turtle: polígonos",
      goal: "Ciclos y ángulos",
      task: "Usa turtle y un ciclo for para dibujar un triángulo, un cuadrado y un hexágono. Reutiliza una función que reciba el número de lados.",
      hint: "El ángulo exterior es 360 dividido entre el número de lados.",
    },
    {
      title: "Una lista de compras inventada",
      goal: "Listas e índices",
      task: "Crea una lista de cinco productos inventados. Añade uno, elimina otro e imprime el primero y el último.",
      hint: "Comprueba la longitud de la lista antes de acceder a un índice.",
    },
    {
      title: "Adivina el número",
      goal: "Ciclos y condiciones",
      task: "Genera un número aleatorio del 1 al 20 y pide intentos hasta que se acierte. Indica si cada intento es demasiado alto o bajo.",
      hint: "Limita el número de intentos y usa un mensaje de salida claro.",
    },
    {
      title: "Piedra, papel o tijera",
      goal: "Elecciones y lógica",
      task: "Deja que el usuario elija una jugada, genera la del ordenador y determina si hay empate o quién gana. Prueba todas las combinaciones.",
      hint: "Comprueba primero el empate y después las tres condiciones de victoria.",
    },
    {
      title: "Una función para contar",
      goal: "Funciones y agregaciones",
      task: "Escribe una función que reciba una lista de números y devuelva el mínimo, el máximo y la media. Comprueba las listas vacías y los decimales.",
      hint: "No dividas entre cero cuando la lista esté vacía.",
    },
    {
      title: "Un diccionario de puntuaciones",
      goal: "Diccionarios y actualizaciones",
      task: "Crea un diccionario con nombres inventados de equipos y sus puntuaciones. Actualiza una puntuación e imprime el equipo con más puntos.",
      hint: "Usa nombres ficticios, no los de tus compañeros.",
    },
    {
      title: "Busca un elemento",
      goal: "Búsqueda lineal",
      task: "Escribe una función que busque un valor en una lista y devuelva su posición o un mensaje si no aparece. Prueba el primero, el último y uno ausente.",
      hint: "Decide qué debe devolver la función antes de escribirla.",
    },
    {
      title: "Ordena sin sort()",
      goal: "Algoritmos de ordenación",
      task: "Ordena una lista corta de números con un método sencillo que elijas. Imprime la lista después de cada paso para observar los cambios.",
      hint: "Usa pocos valores y anota la regla del algoritmo.",
    },
    {
      title: "Leer un CSV",
      goal: "Archivos y filas estructuradas",
      task: "Crea a mano un CSV con datos inventados de libros. Lee sus filas con el módulo csv de Python e imprime el título y las páginas. No uses datos personales.",
      hint: 'Usa newline="" y el módulo csv en lugar de separar el texto manualmente.',
    },
    {
      title: "Un cuestionario pequeño",
      goal: "Estructuras de datos y puntuación",
      task: "Guarda tres preguntas en una lista de diccionarios, muestra las opciones y calcula la puntuación final. Añade una explicación para la respuesta correcta.",
      hint: "Mantén separados el texto de la pregunta, las opciones y la respuesta esperada.",
    },
    {
      title: "Depura con una hipótesis",
      goal: "Pruebas y depuración",
      task: "Escribe tres pruebas sencillas para una función que calcule una media. Introduce a propósito un error en un caso límite y corrígelo usando el mensaje de la prueba.",
      hint: "Reproduce el error con el ejemplo más pequeño posible.",
    },
    {
      title: "Contador de palabras",
      goal: "Cadenas y diccionarios",
      task: "Analiza una frase inventada, normaliza las mayúsculas y la puntuación, y cuenta cuántas veces aparece cada palabra.",
      hint: "No introduzcas textos privados ni copies mensajes de otras personas.",
    },
    {
      title: "Proyecto: aventura con opciones",
      goal: "Combinar un programa",
      task: "Crea una historia de texto con tres opciones, un inventario y al menos dos finales. Dibuja el diagrama de opciones antes de programar.",
      hint: "Usa funciones pequeñas para las escenas y comprueba que cada opción pueda llegar a un final.",
    },
    {
      title: "Proyecto: mejora el código",
      goal: "Refactorización y presentación",
      task: "Organiza la aventura en funciones, añade instrucciones y prueba todas las rutas. Presenta una decisión de diseño y un error que hayas corregido.",
      hint: "Guarda una copia que funcione antes de cambiar el código.",
    },
  ],
  "14-17": [
    {
      title: "Python: tipos y conversiones",
      goal: "Tipos, entrada y validación",
      task: "Escribe una herramienta de línea de comandos para convertir unidades de medida. Valida entradas no numéricas y fuera de rango; separa la conversión de la interfaz en funciones.",
      hint: "Las funciones de conversión deberían ser puras y tener pruebas independientes.",
    },
    {
      title: "Funciones con contrato",
      goal: "Interfaces y pruebas",
      task: "Implementa funciones para calcular la media y la mediana. Define el comportamiento con entradas vacías, decimales y valores no válidos; después, añade pruebas unitarias.",
      hint: "Haz explícitos los requisitos previos, el tipo devuelto y las posibles excepciones.",
    },
    {
      title: "Colecciones y complejidad",
      goal: "Listas, tuplas y diccionarios",
      task: "Resuelve el mismo problema de conteo con una lista y con un diccionario. Compara la legibilidad y el trabajo necesario usando conjuntos de datos sintéticos cada vez mayores.",
      hint: "Elige la estructura según las operaciones que el programa realice con más frecuencia.",
    },
    {
      title: "Analizador de texto",
      goal: "Cadenas y entradas no confiables",
      task: "Crea un analizador para líneas de un formato que definas. Gestiona líneas incompletas, espacios y separadores inesperados sin detener todo el programa.",
      hint: "Valida cada campo antes de usarlo y devuelve errores comprensibles.",
    },
    {
      title: "Búsqueda y ordenación",
      goal: "Algoritmos y complejidad",
      task: "Implementa la búsqueda lineal y binaria en datos ordenados. Comprueba entradas vacías, valores ausentes y duplicados; compara el número de comparaciones.",
      hint: "La búsqueda binaria requiere que los datos estén ordenados previamente.",
    },
    {
      title: "Leer y escribir CSV",
      goal: "Entrada y salida de archivos robusta",
      task: "Lee un CSV sintético, valida sus encabezados y valores, calcula un resumen y guárdalo en un archivo nuevo. No sobrescribas el original.",
      hint: "Usa pathlib y csv; gestiona archivos ausentes y filas mal formadas.",
    },
    {
      title: "Gestiona los errores con claridad",
      goal: "Excepciones y registros",
      task: "Gestiona explícitamente un archivo ausente, un formato incorrecto y una entrada no válida. Registra un mensaje útil sin ocultar excepciones inesperadas.",
      hint: "No uses un except general que convierta cualquier error en un resultado correcto.",
    },
    {
      title: "Módulos y paquetes",
      goal: "Organizar el código",
      task: "Divide un programa pequeño en módulos de lógica, entrada y salida, e interfaz de línea de comandos. Define un punto de entrada y comprueba las importaciones desde la carpeta del proyecto.",
      hint: "Evita ejecutar acciones o leer archivos durante una importación.",
    },
    {
      title: "Clases con responsabilidades",
      goal: "Programación orientada a objetos esencial",
      task: "Modela una biblioteca imaginaria con las clases Book y Catalog. Añade búsquedas y préstamos; después, prueba libros disponibles y ya prestados.",
      hint: "Usa objetos solo cuando simplifiquen el estado y el comportamiento; evita clases decorativas.",
    },
    {
      title: "Pruebas automatizadas",
      goal: "Pruebas unitarias y casos límite",
      task: "Escribe pruebas con pytest para una función que normalice datos. Incluye valores válidos, vacíos y mal formados, cada uno con un resultado esperado.",
      hint: "Una prueba debe comprobar el comportamiento observable, no los detalles internos.",
    },
    {
      title: "Usa una API pública de forma segura",
      goal: "HTTP y JSON",
      task: "Consulta un endpoint público documentado, valida el estado y el esquema de la respuesta e imprime solo campos que no sean personales. Respeta los límites y las condiciones del servicio.",
      hint: "No incluyas claves secretas en el código ni envíes datos personales; pide supervisión adulta.",
    },
    {
      title: "Solicitudes resilientes",
      goal: "Tiempos de espera y respuestas fallidas",
      task: "Añade tiempos de espera, gestión de estados HTTP y validación de campos a un cliente educativo. Prueba una respuesta vacía y una solicitud no disponible.",
      hint: "No repitas solicitudes sin límite ni ignores los errores de red.",
    },
    {
      title: "SQL parametrizado",
      goal: "Consultas y seguridad de datos",
      task: "Crea una base de datos SQLite local con datos inventados. Escribe consultas SELECT y filtros con parámetros, y comprueba los resultados con pruebas.",
      hint: "No construyas consultas concatenando valores proporcionados por el usuario.",
    },
    {
      title: "Una herramienta pequeña de línea de comandos",
      goal: "Argumentos y facilidad de uso",
      task: "Crea una herramienta de línea de comandos que acepte la ruta de un CSV y una columna para analizar. Muestra la ayuda, valida los argumentos y devuelve códigos de salida adecuados.",
      hint: "Usa argparse y mensajes breves; no imprimas el conjunto de datos completo.",
    },
    {
      title: "Proyecto: analizador local de datos",
      goal: "Diseño integral",
      task: "Crea una herramienta que lea un CSV sintético, valide los datos, calcule estadísticas y guarde resultados y un gráfico. Documenta la instalación y las limitaciones.",
      hint: "Separa la entrada, los cálculos y la salida, y prueba las transformaciones.",
    },
    {
      title: "Proyecto: revisión profesional",
      goal: "Calidad, documentación y demostración",
      task: "Revisa el proyecto: añade un README, pruebas para casos límite y un ejemplo reproducible. Presenta las decisiones técnicas y una limitación pendiente.",
      hint: "Usa solo datos ficticios o datos públicos con una licencia verificada.",
    },
  ],
};
