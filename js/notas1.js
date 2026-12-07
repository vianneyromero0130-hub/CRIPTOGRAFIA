/* =========================================================
   notas1.js — Notas largas: Inicio, Tema 1 y Tema 2
   Cada clave es el data-title exacto de la diapositiva.
   ========================================================= */
'use strict';
function paso(n, t) { return `<div class="paso"><i>${n}</i><div>${t}</div></div>`; }
function cuento(t) { return `<div class="cuento">🧒 ${t}</div>`; }
function ojo(t) { return `<div class="ojo">⚠️ ${t}</div>`; }
function clave(t) { return `<div class="clave">💡 ${t}</div>`; }
function preg(q, a) { return `<details><summary>${q}</summary><p>${a}</p></details>`; }
window.NOTAS = window.NOTAS || {};

Object.assign(window.NOTAS, {

/* ------------------------------------------------ 1 */
'Portada': `
<h3>1. ¿Qué es esto?</h3>
<p>Son tus diapositivas para estudiar <b>Criptografía I (CRI201)</b> desde cero. Están hechas para leer <b>en orden</b>: cada tema usa lo que aprendiste en el anterior. Igual que no puedes multiplicar si no sabes sumar, no vas a entender RSA (Tema 3) si no entiendes qué es “cifrar” (Tema 1).</p>
<h3>2. Cómo usar cada parte de la pantalla</h3>
${paso(1, `<b>Flechas ← →</b> del teclado (o los botones ◀ ▶ abajo): cambias de diapositiva.`)}
${paso(2, `<b>Tecla M</b> o el botón <b>☰ Índice</b>: ves la lista de todas las diapositivas agrupadas por tema y saltas a la que quieras.`)}
${paso(3, `<b>Tecla N</b> o el botón amarillo <b>📖 Nota</b>: abre esta explicación larga. Cada diapositiva tiene la suya, sobre lo que esa diapositiva muestra.`)}
${paso(4, `<b>Los cuadros con 🕹️</b> son ejercicios que se mueven: cambia los números, toca los botones y mira qué pasa. Ahí es donde de verdad se aprende.`)}
${paso(5, `<b>Botones “Siguiente paso”</b>: en los ejercicios de examen, la solución aparece de a un paso. Intenta adivinar el siguiente paso ANTES de apretar.`)}
${paso(6, `<b>⛶</b> pone pantalla completa.`)}
<h3>3. Los colores de las tarjetas (para que sepas qué estás leyendo)</h3>
<table><tr><th>Borde</th><th>Significa</th></tr>
<tr><td>Verde 🧒</td><td>Explicación fácil, “como para un niño”.</td></tr>
<tr><td>Amarillo 🤔</td><td>El <b>por qué</b> o el <b>para qué</b>.</td></tr>
<tr><td>Rojo ⚠️</td><td>Cuidado: error común o punto débil.</td></tr>
<tr><td>Violeta</td><td>Alternativas: “¿y por qué no de otra forma?”.</td></tr>
<tr><td>Café/naranja 📝</td><td>Cómo aparece en el <b>examen</b>.</td></tr></table>
<h3>4. Consejo para estudiar</h3>
${clave(`Lee la diapositiva → juega con el 🕹️ → abre la nota → vuelve a mirar la diapositiva. Si en la segunda mirada todo tiene sentido, pasa a la siguiente. Si no, lee la nota otra vez despacio, con papel y lápiz, haciendo las cuentas tú.`)}
`,

/* ------------------------------------------------ 2 */
'Mapa y plan para hoy': `
<h3>1. ¿Para qué sirve esta diapositiva?</h3>
<p>Es el <b>mapa del curso</b>: te muestra los 5 temas y te dice <b>qué es lo más importante para tu examen</b>, según lo que tomó el profe en tus 3 exámenes anteriores.</p>
<h3>2. Los 5 temas, explicados en una frase cada uno</h3>
${paso(1, `<b>Tema 1 · Fundamentos:</b> qué significa cifrar, para qué, los tipos (simétrico y asimétrico), cómo la computadora guarda las letras (bytes, hex, Base64) y la operación XOR.`)}
${paso(2, `<b>Tema 2 · Clásica:</b> los cifrados antiguos (César, Vigenère, transposición…) y cómo se rompen. Sirven para entender las ideas básicas: cambiar letras o moverlas de lugar.`)}
${paso(3, `<b>Tema 3 · Teoría de números:</b> la matemática del “reloj” (módulo), el inverso, los sistemas de ecuaciones con resto y RSA. <b>Es el tema más importante.</b>`)}
${paso(4, `<b>Tema 4 · Simétrico moderno:</b> cómo funcionan DES y AES por dentro y cómo se usan bien.`)}
${paso(5, `<b>Tema 5 · Hash, MAC y aleatorios:</b> la “huella digital” de los datos, cómo comprobar que nadie cambió un mensaje, y por qué el azar importa.`)}
<h3>3. ¿Por qué el Tema 3 es el más importante?</h3>
<p>Porque en tus exámenes:</p>
<table><tr><th>Examen</th><th>Temas</th><th>Qué pidió</th></tr>
<tr><td>1er Parcial</td><td>1 y 2</td><td>Teoría sustitución/transposición, doble transposición, XOR de 1 byte, suma mod 256</td></tr>
<tr><td>2do Parcial</td><td><b>3</b></td><td>Inverso, potencia con Euler, sistema de congruencias, RSA</td></tr>
<tr><td>Final</td><td><b>3</b></td><td>RSA con TCR, exponentes válidos, RSA con sistema</td></tr></table>
<p>Dos de tres exámenes fueron <b>completos</b> del Tema 3. Por eso el plan dice: rojo = inverso, TCR, RSA, Euler.</p>
<h3>4. Plan sugerido de estudio</h3>
${paso(1, `Lee Tema 1 rápido (es la base, pero es fácil).`)}
${paso(2, `Tema 2: concéntrate en transposición doble (la piden con Python).`)}
${paso(3, `Tema 3 despacio, con papel: haz TODOS los ejercicios “Siguiente paso”.`)}
${paso(4, `Temas 4 y 5: lee para poder explicar con palabras.`)}
${paso(5, `Al final: los exámenes resueltos y la práctica infinita.`)}
`,

/* ------------------------------------------------ 3 */
'¿Qué es la criptografía?': `
<h3>1. La idea con un ejemplo de la vida</h3>
${cuento(`Tú y tu amigo inventan un código: cada letra se cambia por la que sigue (A→B, B→C…). “HOLA” se vuelve “IPMB”. Si la profe agarra el papel, lee “IPMB” y no entiende nada. Tu amigo, que sabe el truco (“retroceder una letra”), lee “HOLA”. Eso, exactamente eso, es criptografía: <b>escribir de forma que solo quien conoce el secreto pueda entender</b>.`)}
<p>La palabra viene del griego: <b>kryptós</b> (escondido) + <b>gráphein</b> (escribir).</p>
<h3>2. Las palabras de la tabla, una por una, con el mismo ejemplo</h3>
${paso(1, `<b>Texto plano (M o P):</b> “HOLA”. El mensaje normal que cualquiera entiende. M de “mensaje”, P de “plaintext”.`)}
${paso(2, `<b>Clave (K):</b> “avanzar 1 letra”. El secreto que comparten. Sin ella no se puede descifrar.`)}
${paso(3, `<b>Algoritmo:</b> la receta general: “avanzar k letras”. Fíjate: la receta sirve con cualquier k; la clave es el número concreto (k = 1).`)}
${paso(4, `<b>Cifrar (encriptar):</b> aplicar la receta con la clave: HOLA → IPMB.`)}
${paso(5, `<b>Texto cifrado (C, criptograma):</b> “IPMB”. Lo que viaja y todos pueden ver.`)}
${paso(6, `<b>Descifrar:</b> el camino de vuelta con la clave: IPMB → HOLA.`)}
${paso(7, `<b>Criptoanálisis:</b> lo que hace un espía SIN la clave: “a ver, si pruebo retroceder 1, 2, 3… ¡con 1 sale HOLA!”. Romper un cifrado = descubrir el mensaje (o la clave) sin que te la den.`)}
<p>Y una palabra extra: <b>criptología</b> = criptografía (hacer códigos) + criptoanálisis (romperlos).</p>
<h3>3. ¿Para qué sirve hoy?</h3>
<p>Cada vez que usas WhatsApp, el banco, una tarjeta o el WiFi, tus datos pasan por cables y antenas de otras personas. Sin criptografía, cualquiera en el camino podría leer tus contraseñas o cambiar a quién le mandas dinero.</p>
<h3>4. El principio de Kerckhoffs, explicado</h3>
<p><b>Lo que dice:</b> un sistema debe ser seguro aunque el enemigo conozca TODO el algoritmo; solo la clave debe ser secreta.</p>
${cuento(`Un candado de la ferretería: todos saben cómo funciona por dentro (hay videos en internet), pero sin TU llave no se abre. La seguridad está en la llave, no en esconder cómo es el candado.`)}
<p><b>¿Por qué así y no esconder el algoritmo?</b></p>
<ul><li>Los algoritmos se filtran siempre (alguien lo programa, alguien lo copia, un empleado se va). Si toda tu seguridad era “nadie sabe cómo funciona”, al filtrarse pierdes todo y tienes que inventar otro algoritmo.</li>
<li>Una clave se cambia en un segundo. Un algoritmo, no.</li>
<li>Si el algoritmo es público, miles de expertos lo revisan y encuentran errores antes que los malos. Por eso AES y RSA son públicos.</li></ul>
${ojo(`A esconder el algoritmo se le llama “seguridad por oscuridad” y se considera una mala práctica.`)}
<h3>5. Autoevaluación</h3>
${preg(`En César con k = 3, ¿cuál es el algoritmo y cuál la clave?`, `Algoritmo: “correr las letras k lugares”. Clave: 3.`)}
${preg(`¿Qué diferencia hay entre descifrar y criptoanalizar?`, `Descifrar es volver al texto plano <b>con</b> la clave (lo hace el receptor). Criptoanalizar es intentarlo <b>sin</b> la clave (lo hace el atacante).`)}
`,

/* ------------------------------------------------ 4 */
'Historia en 10 momentos': `
<h3>1. ¿Por qué estudiar historia en criptografía?</h3>
<p>Porque cada cifrado antiguo nos enseñó un <b>error</b> que hoy evitamos. La historia es una pelea: alguien inventa un código “irrompible” → alguien lo rompe → se inventa uno mejor.</p>
<h3>2. Los momentos importantes, uno por uno</h3>
${paso(1, `<b>Escítala espartana (~500 a.C.):</b> una cinta enrollada en un palo. Escribes a lo largo del palo, desenrollas, y la cinta tiene letras desordenadas. Solo con un palo del mismo grosor se vuelve a leer. → Es <b>transposición</b> (las letras se mueven de lugar, no cambian). La clave es el grosor del palo.`)}
${paso(2, `<b>César (~50 a.C.):</b> Julio César corría cada letra 3 lugares. → Es <b>sustitución</b> (cada letra se cambia por otra). Débil: solo 25 claves posibles.`)}
${paso(3, `<b>Al-Kindi (siglo IX):</b> un sabio árabe se dio cuenta de que en cada idioma unas letras salen mucho más que otras. Contando letras se rompe cualquier sustitución simple. → <b>Análisis de frecuencias</b>, el primer criptoanálisis.`)}
${paso(4, `<b>Vigenère (siglo XVI):</b> usar una palabra clave para que cada letra se corra distinto. Esconde las frecuencias. Le decían “le chiffre indéchiffrable” (el indescifrable).`)}
${paso(5, `<b>Kasiski (1863):</b> descubrió que si la clave se repite, el cifrado tiene repeticiones que delatan el largo de la clave → Vigenère roto.`)}
${paso(6, `<b>Kerckhoffs (1883):</b> el principio: el algoritmo puede ser público, solo la clave es secreta.`)}
${paso(7, `<b>Enigma (2ª Guerra Mundial):</b> máquina alemana de rotores. Turing y su equipo construyeron máquinas para romperla → nace la computación moderna.`)}
${paso(8, `<b>DES (1977):</b> primer estándar público de cifrado para computadoras. Clave de 56 bits, hoy rota por fuerza bruta.`)}
${paso(9, `<b>Diffie-Hellman (1976) y RSA (1977):</b> nace la criptografía <b>asimétrica</b> (clave pública). Por fin se puede acordar una clave secreta sin verse en persona.`)}
${paso(10, `<b>AES (2001):</b> el estándar actual, ganó un concurso público mundial. Es lo que protege casi todo hoy.`)}
<h3>3. Lo que aprendimos (lecciones)</h3>
<ul><li>Pocas claves → fuerza bruta (César, DES).</li><li>Si se ven las frecuencias → análisis de frecuencias (sustitución simple).</li><li>Si la clave se repite → Kasiski (Vigenère).</li><li>Algoritmo secreto no sirve → Kerckhoffs.</li><li>Pasar la clave es un problema → criptografía asimétrica.</li></ul>
<h3>4. Autoevaluación</h3>
${preg(`¿La escítala es sustitución o transposición? ¿Por qué?`, `Transposición: las letras son las mismas, solo cambian de posición.`)}
${preg(`¿Qué técnica rompe el César y la sustitución simple?`, `Fuerza bruta (César) y análisis de frecuencias (Al-Kindi).`)}
${preg(`¿Qué problema resolvieron Diffie-Hellman y RSA?`, `El de la distribución de claves: acordar una clave secreta sin un canal seguro.`)}
`,

/* ------------------------------------------------ 5 */
'Los 4 superpoderes': `
<h3>1. ¿Qué es un “servicio de seguridad”?</h3>
<p>Es algo que quieres <b>garantizar</b> sobre un mensaje. No es lo mismo “que nadie lo lea” que “que nadie lo cambie” o “saber quién lo mandó”. Son 4 cosas diferentes y cada una necesita una herramienta diferente.</p>
<h3>2. Los 4 superpoderes con el mismo ejemplo</h3>
<p>Ejemplo: le mandas a tu banco: <b>“Transferir 100 Bs a Juan”</b>.</p>
${paso(1, `<b>🙈 Confidencialidad:</b> que nadie en el camino lea el mensaje (ni sepa a quién le mandas plata). <br>Herramienta: <b>cifrado</b> (AES, RSA). <br>Sin esto: el del WiFi lee tu mensaje.`)}
${paso(2, `<b>🧩 Integridad:</b> que nadie <b>cambie</b> el mensaje. Imagina que alguien cambia “100” por “10000” o “Juan” por “Pedro”. <br>Herramienta: <b>hash / HMAC</b> (un “sello” que se rompe si se toca algo). <br>Ojo: el cifrado solo NO alcanza: un atacante puede cambiar bits del cifrado sin leerlo y el mensaje descifrado sale distinto.`)}
${paso(3, `<b>🪪 Autenticidad:</b> que el banco esté seguro de que el mensaje lo mandaste <b>tú</b>, y no alguien haciéndose pasar por ti. <br>Herramienta: <b>HMAC</b> (clave compartida) o <b>firma digital</b>.`)}
${paso(4, `<b>✍️ No repudio:</b> que después tú <b>no puedas negar</b> que lo mandaste (“yo nunca pedí esa transferencia”). Tiene que haber una prueba que solo tú pudiste crear. <br>Herramienta: <b>solo la firma digital</b> (clave privada que nadie más tiene).`)}
<h3>3. ¿Por qué HMAC no da no repudio? (la mini-pregunta)</h3>
${cuento(`Tú y tu hermano tienen el mismo sello de goma. Aparece un papel sellado. ¿Quién lo selló? ¡Pudo ser cualquiera de los dos! Con HMAC pasa igual: la clave la tienen el emisor y el receptor, así que el receptor también pudo fabricar el mensaje. En cambio con firma digital, la clave privada la tiene <b>solo una persona</b>.`)}
<h3>4. Tabla resumen (muy de examen)</h3>
<table><tr><th>Servicio</th><th>Pregunta que responde</th><th>Herramienta</th></tr>
<tr><td>Confidencialidad</td><td>¿Alguien más lo pudo leer?</td><td>Cifrado (AES, RSA)</td></tr>
<tr><td>Integridad</td><td>¿Lo cambiaron?</td><td>Hash, HMAC, firma</td></tr>
<tr><td>Autenticidad</td><td>¿Quién lo mandó?</td><td>HMAC, firma</td></tr>
<tr><td>No repudio</td><td>¿Puede negarlo?</td><td>Solo firma digital</td></tr></table>
<h3>5. Autoevaluación</h3>
${preg(`Un mensaje cifrado con AES, ¿garantiza integridad?`, `No por sí solo. Hace falta un MAC (o usar AES-GCM, que trae la integridad incluida).`)}
${preg(`¿Qué servicio da una firma digital?`, `Integridad, autenticidad y no repudio. No da confidencialidad (cualquiera puede verificarla y leer el mensaje).`)}
`,

/* ------------------------------------------------ 8 */
'Bloques, flujo y algoritmos': `
<h3>1. ¿De qué trata esta diapositiva?</h3>
<p>Dentro de los cifrados <b>simétricos</b> hay dos formas de trabajar: por <b>bloques</b> o por <b>flujo</b>. Y hay una lista de algoritmos que tienes que saber si se usan o no.</p>
<h3>2. Cifrado por bloques</h3>
${cuento(`Tienes una pizza (el mensaje) y una máquina que solo sabe procesar porciones de exactamente el mismo tamaño. Cortas la pizza en porciones iguales y las metes una por una. Si la última porción quedó chiquita, le agregas “relleno” para que tenga el tamaño correcto.`)}
${paso(1, `El mensaje se corta en bloques de tamaño fijo: <b>DES = 64 bits (8 bytes)</b>, <b>AES = 128 bits (16 bytes)</b>.`)}
${paso(2, `Cada bloque entra a la “máquina” con la clave y sale un bloque cifrado del mismo tamaño.`)}
${paso(3, `Si el último bloque está incompleto se rellena (padding, PKCS#7, Tema 4).`)}
${paso(4, `Cómo se encadenan los bloques entre sí lo decide el <b>modo de operación</b> (ECB, CBC, CTR…, Tema 4).`)}
<h3>3. Cifrado de flujo</h3>
${cuento(`Una manguera: el agua sale de a poquito y continuo. El cifrado de flujo genera una “tira de bytes al azar” (keystream) a partir de la clave y la mezcla con el mensaje byte por byte con XOR, sin esperar a juntar un bloque.`)}
<p>Ventaja: rápido, no necesita relleno, sirve para datos que llegan de a poco (una llamada, un video en vivo). Ejemplos: RC4 (roto), SEAL, <b>ChaCha20</b> (el moderno).</p>
${ojo(`En flujo, <b>nunca</b> reutilices la misma clave+nonce: si dos mensajes usan el mismo keystream, C1⊕C2 = M1⊕M2 y el atacante elimina la clave.`)}
<h3>4. La tabla de algoritmos explicada</h3>
${paso(`DES`, `Clave de 56 bits → 2<sup>56</sup> ≈ 72 mil billones de claves. Parece mucho, pero hoy se prueban todas en horas. <b>Obsoleto.</b>`)}
${paso(`3DES`, `DES aplicado 3 veces (112 o 168 bits). Seguro pero lento y con bloque chico (64 bits). <b>Retirado</b> (NIST lo dio de baja en 2023).`)}
${paso(`AES`, `Bloque 128, clave 128/192/256. Rápido (hasta tiene instrucciones especiales en los procesadores) y sin ataques prácticos. <b>El que hay que usar.</b>`)}
${paso(`RC4`, `De flujo, se usó en WiFi WEP y en HTTPS viejo. Tiene sesgos estadísticos. <b>No usar.</b>`)}
<h3>5. ¿Por qué el tamaño de bloque importa?</h3>
<p>Con bloques de 64 bits, después de cifrar unos 32 GB con la misma clave empiezan a repetirse bloques cifrados por pura probabilidad (paradoja del cumpleaños) y se filtra información (ataque Sweet32 contra 3DES). Con 128 bits ese límite es astronómico.</p>
<h3>6. Autoevaluación</h3>
${preg(`¿Cuántos bytes tiene un bloque de AES? ¿Y de DES?`, `AES: 16 bytes (128 bits). DES: 8 bytes (64 bits).`)}
${preg(`¿Por qué DES ya no es seguro si 2<sup>56</sup> es un número enorme?`, `Porque las computadoras actuales prueban miles de millones de claves por segundo; 2<sup>56</sup> se recorre en horas.`)}
`,

/* ------------------------------------------------ 10 */
'Bytes, ASCII, hex y Base64': `
<h3>1. ¿De qué trata esta diapositiva?</h3>
<p>Es la continuación de la anterior (“¿Cómo una palabra se vuelve número?”). Aquí ves las <b>herramientas de Python</b> para pasar de un “disfraz” a otro, y el truco más importante del examen: <b>quitar las capas</b>.</p>
<h3>2. Las 4 formas de escribir los mismos datos</h3>
<p>Ejemplo: la palabra <b>“cr”</b>.</p>
<table><tr><th>Disfraz</th><th>Cómo se ve</th><th>Para qué</th></tr>
<tr><td>Texto</td><td>cr</td><td>Para leer los humanos</td></tr>
<tr><td>Decimal (bytes)</td><td>99 114</td><td>Para hacer cuentas (XOR, suma)</td></tr>
<tr><td>Hexadecimal</td><td>63 72</td><td>Escribir bytes cortito y sin errores</td></tr>
<tr><td>Base64</td><td>Y3I=</td><td>Mandar bytes por correo/JSON/URL</td></tr></table>
<p>¡Los cuatro son <b>los mismos datos</b>! Solo cambia cómo se escriben, como “cinco”, “5”, “V” y “101” son el mismo número.</p>
<h3>3. Las funciones de Python, una por una</h3>
${paso(1, `<code>ord('c')</code> → 99. “Dame el número de esta letra”. (ord = ordinal, el número de orden en la tabla).`)}
${paso(2, `<code>chr(99)</code> → 'c'. Al revés: “dame la letra de este número” (chr = character).`)}
${paso(3, `<code>bytes.fromhex("6372")</code> → b'cr'. Lee los pares hex “63” y “72” y los convierte en bytes.`)}
${paso(4, `<code>b"cr".hex()</code> → '6372'. Al revés.`)}
${paso(5, `<code>base64.b64decode("Y3I=")</code> → b'cr'. Quita el disfraz Base64.`)}
${paso(6, `<code>base64.b64encode(b"cr")</code> → b'Y3I='. Pone el disfraz.`)}
${paso(7, `<code>b"cr".decode()</code> → 'cr'. Convierte bytes en texto normal (str). Y <code>"cr".encode()</code> hace lo contrario.`)}
${clave(`La <b>b</b> delante de b"cr" significa “esto son bytes, no texto”. Python los trata distinto: con bytes puedes hacer cuentas (cada elemento es un número 0-255); con texto no.`)}
<h3>4. ¿Por qué Base64 y hex NO son cifrado?</h3>
<p>Porque <b>no tienen clave</b>. Cifrar significa que sin un secreto no puedes volver atrás. Con Base64 cualquiera usa <code>b64decode</code> y listo. Es como escribir en mayúsculas: cambia cómo se ve, no esconde nada.</p>
<h3>5. El truco de las capas (lo que pidió el 1er Parcial)</h3>
${cuento(`Te vistes así: polera, luego chompa, luego chaqueta. Para desvestirte, primero chaqueta, luego chompa, luego polera. ¡Al revés! Con los datos igual: si el profe hizo <b>texto → XOR → hex → Base64</b>, tú haces <b>Base64 → hex → XOR → texto</b>.`)}
${paso(1, `¿Tiene letras mayúsculas, minúsculas, números y quizás = al final? → Es Base64 → <code>b64decode</code>.`)}
${paso(2, `¿Lo que salió tiene solo 0-9 y a-f y largo par? → Es hex → <code>bytes.fromhex</code>.`)}
${paso(3, `¿Salieron bytes raros (no letras)? → Ahí está el cifrado de verdad (XOR, suma…) → fuerza bruta.`)}
<h3>6. Autoevaluación</h3>
${preg(`Decodificas un Base64 y obtienes "6372797074". ¿Qué haces?`, `Es hex (solo 0-9 a-f, largo par) → bytes.fromhex → b'crypt'.`)}
${preg(`¿Qué devuelve ord('A')? ¿Y chr(97)?`, `65 y 'a'.`)}
`,

/* ------------------------------------------------ 11 */
'XOR: la operación mágica': `
<h3>1. ¿Qué es XOR?</h3>
<p>XOR (se dice “equis-or”, “o exclusivo”, símbolo ⊕) es una operación entre dos bits que responde una sola pregunta: <b>¿son distintos?</b> Si son distintos da 1, si son iguales da 0.</p>
${cuento(`Un interruptor de luz: la clave dice si tocas el interruptor (1) o no (0). Si lo tocas, la luz cambia (prendida ↔ apagada). Si no, se queda igual. Y si lo tocas DOS veces, ¡vuelve a como estaba! Ese es todo el secreto del XOR.`)}
<h3>2. Cómo se hace con un byte (paso a paso)</h3>
<p>Ejemplo: letra 'c' = 99 con clave 90.</p>
${paso(1, `Pasa los dos números a binario (8 focos): 99 = <b>01100011</b>, 90 = <b>01011010</b>.`)}
${paso(2, `Compara columna por columna:<br><span class="mono">01100011<br>01011010<br>--------<br>00111001</span><br>(0,0→0; 1,1→0; 1,0→1; 0,1→1…)`)}
${paso(3, `El resultado 00111001 = 32+16+8+1 = <b>57</b> = el carácter '9'.`)}
${paso(4, `Para volver: 57 ⊕ 90 → 00111001 ⊕ 01011010 = 01100011 = 99 = 'c'. ✔`)}
<p>En Python: <code>99 ^ 90</code> → 57 (el símbolo ^ es XOR en Python, ¡no es potencia!).</p>
${ojo(`En Python <code>^</code> es XOR y <code>**</code> es potencia. 2^3 = 1, pero 2**3 = 8. Error muy común.`)}
<h3>3. Las 4 propiedades (te las pueden preguntar por nombre)</h3>
${paso(1, `<b>Conmutativa:</b> A⊕B = B⊕A. El orden no importa (como en la suma).`)}
${paso(2, `<b>Asociativa:</b> (A⊕B)⊕C = A⊕(B⊕C). Puedes agrupar como quieras.`)}
${paso(3, `<b>Elemento neutro / identidad:</b> A⊕0 = A. XOR con cero no cambia nada (no tocas el interruptor).`)}
${paso(4, `<b>Autoinverso:</b> A⊕A = 0. Algo XOR sí mismo se borra (todos los bits iguales → todo 0).`)}
<p><b>Juntando las 4:</b> (M⊕K)⊕K = M⊕(K⊕K) [asociativa] = M⊕0 [autoinverso] = M [identidad]. Por eso <b>la misma operación cifra y descifra</b>.</p>
<h3>4. ¿Por qué XOR y no AND u OR?</h3>
<table><tr><th>A</th><th>K</th><th>AND</th><th>OR</th><th>XOR</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr></table>
<p>Mira la columna AND cuando K=0: da 0 tanto si A era 0 como si era 1 → <b>perdiste información</b>, no puedes saber qué era A. OR pierde información cuando K=1. XOR es el único donde, sabiendo K, siempre sabes A. Además, si K es al azar, el resultado es 50% ceros y 50% unos: no se filtra nada (esa es la idea del “one-time pad”, el cifrado perfecto).</p>
<h3>5. El ejemplo de la Tarea 2 (cadena de claves), explicado</h3>
${paso(1, `Te dan: K1, K1⊕K2, K2⊕K3, K3⊕K4 y FLAG⊕K4 (todas en hex).`)}
${paso(2, `Haces XOR de las cuatro primeras: K1 ⊕ (K1⊕K2) ⊕ (K2⊕K3) ⊕ (K3⊕K4).`)}
${paso(3, `Reordena (conmutativa/asociativa): (K1⊕K1) ⊕ (K2⊕K2) ⊕ (K3⊕K3) ⊕ K4 = 0⊕0⊕0⊕K4 = <b>K4</b>.`)}
${paso(4, `Ahora (FLAG⊕K4) ⊕ K4 = FLAG. ¡Listo!`)}
<h3>6. Autoevaluación</h3>
${preg(`Calcula 5 ⊕ 3.`, `101 ⊕ 011 = 110 = 6.`)}
${preg(`Si C = M ⊕ K y conoces C y M, ¿cómo sacas K?`, `K = C ⊕ M (haces XOR a ambos lados con M). Por eso el texto conocido rompe el XOR.`)}
`,

/* ------------------------------------------------ 12 */
'Romper XOR de 1 byte (1er Parcial ej.3)': `
<h3>1. ¿Qué pedía el examen?</h3>
<p>“Una bandera fue cifrada con XOR usando <b>un solo byte</b> como clave. El resultado se escribió en hexadecimal y ese hexadecimal se volvió a codificar en Base64.” Hay que encontrar la clave y la bandera.</p>
<h3>2. ¿Por qué se puede romper?</h3>
<p><b>Razón 1 — pocas claves:</b> un byte va de 0 a 255 → solo <b>256 claves posibles</b>. Una computadora prueba las 256 en menos de un milisegundo. A probar todas se le llama <b>fuerza bruta</b>.</p>
<p><b>Razón 2 — sé cómo empieza:</b> todas las banderas tienen el formato <code>crypto{...}</code>. Entonces, cuando pruebe una clave, sé reconocer si es la correcta: el resultado tiene que empezar con “crypto{” y terminar con “}”. A esto se le llama <b>texto plano conocido</b>.</p>
${cuento(`Un candado de bicicleta de 3 ruedas tiene 1000 combinaciones. Si tienes tiempo, pruebas 000, 001, 002… hasta que abre. Sabes que abrió porque… ¡se abre! Aquí “se abre” = “sale crypto{”.`)}
<h3>3. Paso a paso, qué hace el código</h3>
${paso(1, `<code>base64.b64decode(cadena)</code>: quita la capa de afuera (Base64). Sale <code>b'3928232a…'</code>. Con <code>.decode()</code> lo convierto en texto: “3928232a…”.`)}
${paso(2, `Miro el resultado: solo tiene 0-9 y a-f → ¡es hex! <code>bytes.fromhex(hexa)</code> → los bytes cifrados de verdad: 0x39, 0x28, 0x23…`)}
${paso(3, `<code>for clave in range(256)</code>: pruebo k = 0, 1, 2 … 255.`)}
${paso(4, `Para cada byte cifrado b: <code>chr(b ^ clave)</code> = la letra que saldría con esa clave. Las junto en <code>texto</code>.`)}
${paso(5, `<code>if texto.startswith("crypto{") and texto.endswith("}")</code>: si sí, imprimo. Solo una clave pasa el filtro.`)}
<h3>4. ¿Cómo sé que la clave es 90 sin probar las 256? (truco a mano)</h3>
<p>El primer byte cifrado es <b>0x39 = 57</b>, y la primera letra de la bandera es 'c' = <b>99</b>. Como C = M ⊕ K → K = C ⊕ M = 57 ⊕ 99:</p>
<p class="mono">00111001 (57)<br>01100011 (99)<br>01011010 = 90 = 0x5a</p>
<p>¡La clave es <b>90</b>! Solo necesité UNA letra conocida. Con ella descifro todo: <b>crypto{combinando_capas_de_cifrado}</b>.</p>
<h3>5. ¿Qué aprendemos?</h3>
<ul><li>Una clave de 1 byte es ridículamente débil (256 opciones).</li><li>Si conoces una parte del mensaje, el XOR revela la clave al instante.</li><li>Base64 y hex no agregan seguridad: son solo capas que se quitan.</li></ul>
<h3>6. Autoevaluación</h3>
${preg(`Si el primer byte cifrado fuera 0x21 y sabes que empieza con 'c', ¿cuál es la clave?`, `0x21 = 33. 33 ⊕ 99 = 00100001 ⊕ 01100011 = 01000010 = 66.`)}
${preg(`¿En qué orden se quitan las capas?`, `Base64 → hex → XOR. Al revés de como se pusieron.`)}
`,

/* ------------------------------------------------ 13 */
'Suma mod 256 (1er Parcial ej.4) y clave repetida': `
<h3>1. ¿Qué pedía el examen?</h3>
<p>“A cada byte de la bandera se le <b>sumó</b> una constante k (módulo 256). El resultado está en hex: 88979e95…”. Hay que encontrar k y la bandera.</p>
<h3>2. ¿Qué es sumar “mod 256”?</h3>
${cuento(`Un byte es como el cuentakilómetros de un auto viejo que solo llega a 255. Si estás en 250 y avanzas 10, no puede mostrar 260: da la vuelta y muestra <b>4</b> (porque 260 − 256 = 4). Eso es “mod 256”: si te pasas de 255, restas 256.`)}
<p><b>Cifrar:</b> C = (M + k) mod 256. <b>Descifrar:</b> M = (C − k) mod 256. Si al restar sale negativo, sumas 256 (Python lo hace solo con <code>%</code>).</p>
<h3>3. ¿Por qué hay que RESTAR y no hacer XOR?</h3>
<p>Porque cada operación tiene su “botón deshacer”: lo contrario de sumar es restar; lo contrario de XOR es XOR. Si al descifrar haces XOR, sale basura. ¡La misma bandera lo dice: <b>suma_no_es_xor</b>!</p>
<h3>4. Paso a paso</h3>
${paso(1, `<code>bytes.fromhex("88979e…")</code> → bytes: 0x88=136, 0x97=151, 0x9e=158…`)}
${paso(2, `Truco a mano: el primer byte (136) debe ser 'c' (99) + k. Entonces k = 136 − 99 = <b>37</b>.`)}
${paso(3, `Compruebo con el segundo: 0x97 = 151 − 37 = 114 = 'r' ✔ (crypto empieza con c, r).`)}
${paso(4, `Descifro todos con (b − 37) % 256 → <b>crypto{suma_no_es_xor}</b>.`)}
<p>En Python con fuerza bruta: <code>for clave in range(256)</code> y <code>chr((b - clave) % 256)</code>, filtrando por “crypto{”.</p>
<h3>5. Clave repetida (Tarea 2, ej.10)</h3>
<p>Si en lugar de 1 byte la clave es una <b>palabra</b> (ej. “KEY” → K, E, Y, K, E, Y, …), ya no son 256 opciones sino 256<sup>largo</sup>. Pero el texto conocido lo rompe igual:</p>
${paso(1, `Sabes que el mensaje empieza con “crypto{” (7 letras).`)}
${paso(2, `Clave = cifrado ⊕ mensaje conocido: haces XOR de los primeros 7 bytes cifrados con “crypto{”.`)}
${paso(3, `Te salen 7 bytes de clave, por ejemplo “myXORkm”. Ves que después de “myXORke” empieza a repetirse → la clave es “myXORkey” (o lo que se repita).`)}
${paso(4, `Repites la clave a lo largo del mensaje y haces XOR → bandera completa.`)}
<h3>6. Autoevaluación</h3>
${preg(`(250 + 10) mod 256 = ?`, `4.`)}
${preg(`Si C = 5 y k = 37, ¿cuál es M?`, `(5 − 37) mod 256 = −32 + 256 = 224.`)}
`,

/* ------------------------------------------------ 14 */
'Sustitución vs transposición': `
<h3>1. Las dos únicas ideas de los cifrados clásicos</h3>
<p>Todos los cifrados clásicos hacen una de dos cosas (o las dos): <b>cambiar las letras por otras</b> o <b>cambiarlas de lugar</b>.</p>
${cuento(`Una fila de 4 niños: Hugo, Olga, Luis, Ana (H-O-L-A).<br>• <b>Sustitución:</b> cada niño se pone un disfraz, pero se queda en su lugar: K-R-O-D. Las posiciones son iguales; las “caras” cambiaron.<br>• <b>Transposición:</b> nadie se disfraza, solo se cambian de lugar: L-A-H-O. Las caras son las mismas; las posiciones cambiaron.`)}
<h3>2. Sustitución en detalle</h3>
<ul><li><b>Monoalfabética:</b> cada letra se cambia SIEMPRE por la misma (si A→D, todas las A del mensaje son D). Ej.: César, afín, Atbash. Débil: la letra más común del cifrado será la E disfrazada.</li>
<li><b>Polialfabética:</b> la misma letra puede cambiarse por distintas según su posición. Ej.: Vigenère. Más fuerte: aplana las frecuencias.</li>
<li><b>Poligrámica:</b> cambia grupos de letras (pares). Ej.: Playfair.</li></ul>
<h3>3. Transposición en detalle</h3>
<p>Las letras del cifrado son <b>exactamente las mismas</b> que las del mensaje (es un anagrama). Ej.: escítala, transposición por columnas con clave, doble transposición.</p>
<h3>4. La pregunta 1c del examen: ¿qué pasa con el IF en transposición?</h3>
<p>El <b>índice de frecuencias (IF)</b> mide si las letras más comunes del texto son las típicas del español (E, A, O, S, R, N) y las menos comunes las típicas raras (F, Z, J, X, W, K).</p>
${paso(1, `En <b>transposición</b>, las letras no cambian, solo se mueven. Si el mensaje tenía muchas E, el cifrado también tiene muchas E. → <b>IF alto</b> (cerca de 12, el máximo).`)}
${paso(2, `En <b>sustitución</b>, la E se disfrazó (por ejemplo de H). Ahora la letra más común es H, que no está en EAOSRN. → <b>IF bajo</b>.`)}
${paso(3, `Por eso el IF sirve para <b>diagnosticar</b>: si te dan un cifrado desconocido y el IF sale alto, casi seguro es transposición.`)}
<h3>5. ¿Por qué los cifrados modernos usan las dos?</h3>
<p>Solo sustitución → se rompe con frecuencias. Solo transposición → se rompe con anagramas. Las dos juntas, repetidas muchas veces (rondas), mezclan tanto que ya no queda ningún patrón. AES hace exactamente eso: SubBytes (sustitución) + ShiftRows (transposición) + MixColumns (mezcla), 10 a 14 veces.</p>
<h3>6. Autoevaluación</h3>
${preg(`“CRIPTO” → “PTOCRI”. ¿Sustitución o transposición?`, `Transposición: mismas letras, distinto orden.`)}
${preg(`¿Por qué Vigenère es polialfabético?`, `Porque la misma letra del mensaje se cifra distinto según la letra de la clave que le toque.`)}
`,

/* ------------------------------------------------ 15 */
'César': `
<h3>1. ¿Cómo funciona?</h3>
${cuento(`Escribe el abecedario en una tira de papel y otra copia en otra tira. Pon una encima de la otra y corre la de abajo 3 lugares. Ahora debajo de la A está la D, debajo de la B la E… Para cifrar, buscas cada letra arriba y escribes la de abajo.`)}
<h3>2. Con números (como lo pide el examen)</h3>
${paso(1, `Letras a números (A=0 … Z=25): HOLA → 7, 14, 11, 0.`)}
${paso(2, `Sumo k = 3: 10, 17, 14, 3.`)}
${paso(3, `Aplico mod 26 (si me paso de 25, resto 26). Aquí no hace falta.`)}
${paso(4, `Números a letras: K, R, O, D → <b>KROD</b>.`)}
<p><b>Fórmulas:</b> C = (M + k) mod n &nbsp; y &nbsp; M = (C − k) mod n, con n = 26 (sin Ñ) o n = 27 (con Ñ).</p>
<h3>3. ¿Para qué es el “mod”? Ejemplo con vuelta</h3>
<p>XYZ con k = 3: X=23 → 26 → 26 mod 26 = 0 = A. Y=24 → 27 mod 26 = 1 = B. Z=25 → 28 mod 26 = 2 = C. → <b>ABC</b>. El mod hace que el abecedario sea un círculo: después de Z viene A.</p>
<h3>4. ¿Por qué es tan débil?</h3>
${paso(1, `<b>Pocas claves:</b> solo k = 1…25 sirven (k = 0 y k = 26 no cambian nada). Pruebas las 25 y lees cuál tiene sentido. El juego tiene un botón que muestra todas.`)}
${paso(2, `<b>Monoalfabético:</b> la E siempre se convierte en la misma letra. Si en el cifrado la H aparece muchísimo, seguramente H = E → k = 3.`)}
<h3>5. Variantes</h3>
<ul><li><b>ROT13:</b> César con k = 13. Aplicarlo dos veces devuelve el original (13+13 = 26).</li><li><b>Atbash:</b> A↔Z, B↔Y… (C = 25 − M). No tiene clave.</li></ul>
<h3>6. Python</h3>
<pre>alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
def cesar(texto, k):
    r = ""
    for letra in texto:
        if letra in alfabeto:
            r += alfabeto[(alfabeto.index(letra) + k) % 26]
        else:
            r += letra
    return r
print(cesar("HOLA", 3))    # KROD
print(cesar("KROD", -3))   # HOLA</pre>
<h3>7. Autoevaluación</h3>
${preg(`Cifra “ZORRO” con k = 2.`, `Z=25→27→1=B, O=14→16=Q, R=17→19=T, R→T, O→Q → <b>BQTTQ</b>.`)}
${preg(`Descifra “D” con k = 5.`, `3 − 5 = −2 → −2 + 26 = 24 = Y.`)}
`,

/* ------------------------------------------------ 16 */
'Cifrado afín': `
<h3>1. La fórmula</h3>
<p class="mono">C = (a·M + b) mod n</p>
<p>Es César con un paso extra: antes de correr las letras, las <b>multiplicas</b> por a.</p>
${cuento(`Imagina que caminas por el abecedario en círculo. César es: “avanza b pasos”. Afín es: “camina dando saltos de a letras, y al final avanza b más”. Con a = 1 es César normal; con a = 5 cada letra del mensaje te manda 5 lugares más lejos que la anterior.`)}
<h3>2. Ejemplo paso a paso (n = 26, a = 5, b = 8)</h3>
${paso(1, `H = 7 → 5·7 + 8 = 43 → 43 mod 26 = 17 = R.`)}
${paso(2, `O = 14 → 5·14 + 8 = 78 → 78 mod 26 = 0 = A.`)}
${paso(3, `L = 11 → 5·11 + 8 = 63 → 63 mod 26 = 11 = L.`)}
${paso(4, `A = 0 → 0 + 8 = 8 = I. → HOLA = <b>RALI</b>.`)}
<h3>3. ¿Cómo se descifra? ¡Hace falta el inverso!</h3>
<p>Para deshacer “multiplicar por a” habría que dividir entre a. Pero en el reloj (mod) no hay fracciones. Se usa el <b>inverso modular a⁻¹</b>: un número que multiplicado por a da 1 en el reloj.</p>
<p class="mono">M = a⁻¹ · (C − b) mod n</p>
${paso(1, `Para a = 5, n = 26: 5·21 = 105 = 4·26 + 1 → <b>5⁻¹ = 21</b>.`)}
${paso(2, `Desciframos R = 17: (17 − 8) = 9 → 21·9 = 189 → 189 mod 26 = 189 − 182 = 7 = H ✔.`)}
<p>Con n = 27 (la diapositiva): 5⁻¹ = 11 porque 5·11 = 55 = 2·27 + 1.</p>
<h3>4. ¿Por qué a debe ser coprimo con n?</h3>
${paso(1, `Prueba a = 2 con n = 26: A=0 → 0, N=13 → 26 mod 26 = 0. ¡A y N se cifran igual!`)}
${paso(2, `Si dos letras dan lo mismo, al descifrar no sabes cuál era → no se puede descifrar.`)}
${paso(3, `Eso pasa cuando a y n comparten un factor (2 y 26 comparten el 2). Si mcd(a, n) = 1, nunca pasa y además existe a⁻¹.`)}
<p><b>¿Cuántos a sirven?</b> Los coprimos con n. Eso lo cuenta la función φ (Tema 3): φ(26) = 12 (1,3,5,7,9,11,15,17,19,21,23,25); φ(27) = 18 (todos los que no son múltiplos de 3).</p>
<h3>5. ¿Es seguro?</h3>
<p>No: con n = 26 hay 12 × 26 = 312 claves (a, b); se prueban todas al instante. Y como es monoalfabético, se rompe con frecuencias: con 2 letras conocidas armas 2 ecuaciones y despejas a y b.</p>
<h3>6. Autoevaluación</h3>
${preg(`¿Sirve a = 13 con n = 26?`, `No: mcd(13, 26) = 13 ≠ 1.`)}
${preg(`Con a = 3, b = 1, n = 26, cifra la C.`, `C = 2 → 3·2 + 1 = 7 = H.`)}
`,

/* ------------------------------------------------ 17 */
'Frecuencias, IC e IF': `
<h3>1. La idea de Al-Kindi</h3>
<p>En cualquier texto largo en español, las letras no aparecen igual de seguido. La <b>E</b> (~13%) y la <b>A</b> (~12%) son las reinas; luego O, S, R, N, I, D, L, C, T, U. Las rarísimas: K, W, X, Z, J, F (cada una menos del 1–2%). Las vocales juntas son casi la mitad del texto.</p>
${cuento(`Si alguien disfrazó todas las letras (sustitución monoalfabética), igual no puede esconder cuántas veces aparece cada disfraz. Si el disfraz “Q” aparece 13 veces de cada 100, ¡ese disfraz casi seguro esconde a la E!`)}
<h3>2. Cómo romper una sustitución con frecuencias (paso a paso)</h3>
${paso(1, `Cuenta cuántas veces aparece cada letra del cifrado.`)}
${paso(2, `Ordénalas de más a menos.`)}
${paso(3, `Supón que la más frecuente es E, la segunda A, etc.`)}
${paso(4, `Reemplaza y mira qué palabras empiezan a aparecer (“DE”, “LA”, “QUE”, “EL” son muy comunes). Corrige donde no tenga sentido.`)}
<p>En César es todavía más fácil: si la letra más común es H, entonces E → H = +3, ¡ya tienes la clave!</p>
<h3>3. El Índice de Coincidencia (IC)</h3>
<p><b>Qué mide:</b> si sacas dos letras al azar del texto, ¿qué probabilidad hay de que sean iguales?</p>
<p class="mono">IC = Σ fᵢ·(fᵢ − 1) / [N·(N − 1)]</p>
<p>fᵢ = cuántas veces aparece la letra i; N = total de letras.</p>
${paso(1, `<b>Texto en español real:</b> como hay letras muy frecuentes, es probable sacar dos E → IC ≈ <b>0,0775</b>.`)}
${paso(2, `<b>Texto completamente al azar:</b> todas las letras igual de probables → IC ≈ 1/26 ≈ <b>0,038</b>.`)}
<p><b>¿Para qué sirve?</b> La sustitución monoalfabética y la transposición solo cambian nombres o posiciones, no cuántas veces se repite cada símbolo → el IC se queda en ~0,0775. Vigenère mezcla las frecuencias → el IC baja hacia 0,038. Así sabes qué familia de cifrado es.</p>
<h3>4. El Índice de Frecuencias (IF), de 0 a 12</h3>
${paso(1, `Toma las 6 letras MÁS frecuentes del texto. Cuenta cuántas están en {E, A, O, S, R, N}. (de 0 a 6)`)}
${paso(2, `Toma las 6 MENOS frecuentes. Cuenta cuántas están en {F, Z, J, X, W, K}. (de 0 a 6)`)}
${paso(3, `Suma → IF de 0 a 12.`)}
<p><b>IF alto</b> (≥ 9) → las letras son las de siempre → <b>transposición</b>. <b>IF bajo</b> pero IC ~0,0775 → las letras cambiaron de nombre → <b>sustitución monoalfabética</b>.</p>
<h3>5. Tabla de diagnóstico</h3>
<table><tr><th>IC</th><th>IF</th><th>Es…</th></tr><tr><td>≈ 0,0775</td><td>alto</td><td>Transposición</td></tr><tr><td>≈ 0,0775</td><td>bajo</td><td>Sustitución monoalfabética</td></tr><tr><td>≈ 0,04–0,05</td><td>bajo</td><td>Polialfabética (Vigenère)</td></tr></table>
${ojo(`Con textos cortos (menos de ~100 letras) las frecuencias engañan. Por eso los cifrados se rompen mejor cuanto más largo es el mensaje.`)}
<h3>6. Autoevaluación</h3>
${preg(`¿Por qué la transposición no cambia el IC?`, `Porque las letras son las mismas, en distinto orden: cada letra sigue apareciendo las mismas veces.`)}
${preg(`Un cifrado tiene IC = 0,040. ¿Qué piensas?`, `Probablemente polialfabético (Vigenère): las frecuencias están aplanadas.`)}
`,

/* ------------------------------------------------ 18 */
'Vigenère y Kasiski': `
<h3>1. La idea</h3>
<p>César usa el mismo corrimiento para todas las letras. <b>Vigenère</b> usa una <b>palabra clave</b>: cada letra de la clave dice cuánto correr la letra del mensaje que le toca.</p>
${cuento(`Tienes varios Césares distintos y los vas usando en ronda: el primero corre 15 (P), el segundo 24 (Y), el tercero 19 (T)… y cuando se acaban vuelves a empezar.`)}
<h3>2. Ejemplo del profe: HOLAMUNDO con PYTHON</h3>
${paso(1, `Escribo la clave debajo repitiéndola:<br><span class="mono">H O L A M U N D O<br>P Y T H O N P Y T</span>`)}
${paso(2, `Paso todo a números: H=7, P=15 · O=14, Y=24 · L=11, T=19 · A=0, H=7 · M=12, O=14 · U=20, N=13 · N=13, P=15 · D=3, Y=24 · O=14, T=19.`)}
${paso(3, `Sumo mod 26: 7+15=22=W · 14+24=38−26=12=M · 11+19=30−26=4=E · 0+7=7=H · 12+14=26→0=A · 20+13=33−26=7=H · 13+15=28−26=2=C · 3+24=27−26=1=B · 14+19=33−26=7=H.`)}
${paso(4, `Resultado: <b>WMEH AHCBH</b>.`)}
<p>Fíjate: la O se cifró como M la primera vez y como H la última. ¡Misma letra, distinto disfraz! Eso es <b>polialfabético</b>.</p>
<p><b>Descifrar:</b> Mᵢ = (Cᵢ − Kᵢ) mod 26 (restar en vez de sumar).</p>
<h3>3. ¿Por qué fue “indescifrable” durante 300 años?</h3>
<p>Porque las frecuencias se aplanan: la E a veces es W, a veces M, a veces H… La letra más frecuente del cifrado ya no corresponde a la E. El análisis de frecuencias directo deja de funcionar (el IC baja a ≈ 0,04).</p>
<h3>4. Cómo lo rompió Kasiski (1863), paso a paso</h3>
${paso(1, `Busca trozos de 3 o más letras que se repitan en el cifrado (ej. “XKT” aparece en la posición 10 y en la 40).`)}
${paso(2, `¿Por qué se repiten? Probablemente es la misma palabra del mensaje (como “QUE”) cifrada con la misma parte de la clave. Eso solo pasa si la distancia es <b>múltiplo del largo de la clave</b>.`)}
${paso(3, `Calcula las distancias entre repeticiones (40 − 10 = 30, y otras: 18, 42…) y saca el <b>MCD</b>: mcd(30, 18, 42) = 6 → la clave probablemente mide <b>6</b>.`)}
${paso(4, `Separa el cifrado en 6 grupos: letras 1, 7, 13…; letras 2, 8, 14…; etc. Cada grupo fue cifrado con UNA sola letra de la clave → ¡cada grupo es un César!`)}
${paso(5, `En cada grupo haz análisis de frecuencias (la más común = E) → sacas cada letra de la clave.`)}
<h3>5. ¿Cómo hacerlo seguro? (para entender lo moderno)</h3>
<p>Si la clave fuera <b>tan larga como el mensaje, totalmente al azar y usada una sola vez</b>, no habría repeticiones y sería imposible de romper: eso es el <b>one-time pad</b> (libreta de un solo uso). El problema: compartir una clave tan larga es poco práctico.</p>
<h3>6. Autoevaluación</h3>
${preg(`Cifra “AB” con clave “CD”.`, `A+C = 0+2 = 2 = C; B+D = 1+3 = 4 = E → CE.`)}
${preg(`Kasiski encuentra distancias 12, 20 y 28. ¿Largo probable de la clave?`, `mcd(12, 20, 28) = 4.`)}
`,

/* ------------------------------------------------ 19 */
'Playfair': `
<h3>1. La idea</h3>
<p>En vez de cifrar letra por letra, Playfair cifra <b>de a dos letras</b> (dígrafos), usando una tabla de 5×5. Lo inventó Wheatstone (1854) y lo popularizó Lord Playfair.</p>
<h3>2. Paso 1: armar la tabla (ejemplo con clave MONARCHY)</h3>
${paso(1, `Escribe la clave quitando letras repetidas: M O N A R C H Y.`)}
${paso(2, `Completa con el resto del abecedario en orden, sin repetir y <b>juntando I y J en una casilla</b> (25 casillas, sin Ñ).`)}
<p class="mono">M O N A R<br>C H Y B D<br>E F G I K<br>L P Q S T<br>U V W X Z</p>
<p><b>¿Por qué I/J juntas?</b> Porque 5×5 = 25 y el abecedario tiene 26 letras: hay que sacrificar una. La J es poco común y se confunde poco con la I.</p>
<h3>3. Paso 2: preparar el mensaje</h3>
${paso(1, `Separa en pares: INSTRUMENTS → IN ST RU ME NT S…`)}
${paso(2, `Si sobra una letra al final, agrega X (o Z): …NT SZ.`)}
${paso(3, `Si un par tiene dos letras iguales (como “LL” de LLAMA), mete una X entre ellas: LX LA MA.`)}
<h3>4. Paso 3: las 3 reglas para cada par</h3>
${paso(`🔁`, `<b>Misma fila:</b> cada letra se cambia por la de su <b>derecha</b> (si está al borde, da la vuelta).`)}
${paso(`⬇️`, `<b>Misma columna:</b> cada letra se cambia por la de <b>abajo</b>. Ej.: HO → H está en (fila 2, col 2), O en (fila 1, col 2) → misma columna → H baja a F, O baja a H → <b>FH</b>.`)}
${paso(`▭`, `<b>Rectángulo</b> (distinta fila y columna): cada letra se queda en su fila pero toma la columna de la otra. Ej.: IN → I (fila 3, col 4), N (fila 1, col 3) → I toma col 3 en su fila = G; N toma col 4 en su fila = A → <b>GA</b>.`)}
<p>Resultado completo con MONARCHY: IN ST RU ME NT SZ → <b>GA TL MZ CL RQ TX</b>.</p>
<p><b>Descifrar:</b> reglas al revés (izquierda en vez de derecha, arriba en vez de abajo; el rectángulo es igual).</p>
<h3>5. ¿Por qué es mejor que César y cómo se rompe?</h3>
<p>Mejor: hay 26 letras pero ~600 pares posibles; las frecuencias de pares son mucho más difíciles de usar y una letra no siempre se cifra igual. <br>Se rompe: igual existen pares frecuentes en español (DE, ES, EN, EL, LA, OS…); con suficiente texto se reconstruye la tabla. Y nunca un par se cifra como sí mismo invertido de forma tonta… pero si AB→XY entonces BA→YX, lo que da pistas.</p>
<h3>6. Autoevaluación</h3>
${preg(`Con la tabla MONARCHY, cifra “LA”.`, `L (fila 4, col 1), A (fila 1, col 4) → rectángulo → L toma col 4 de su fila = S; A toma col 1 de su fila = M → SM.`)}
${preg(`¿Qué haces con “BALLENA”?`, `BA LX LE NA (separar LL con X).`)}
`,

/* ------------------------------------------------ 20 */
'Transposición simple por columnas': `
<h3>1. La idea</h3>
${cuento(`Escribes el mensaje en una cuadrícula, fila por fila, como en un cuaderno. Después lo lees de arriba hacia abajo, columna por columna, pero no en orden normal sino en el orden que dicta la clave. Las letras no cambian; solo se desordenan.`)}
<h3>2. Ejemplo del Excel del profe: HOLA FACULTAD TECNOLOGIA con clave PYTHON</h3>
${paso(1, `Quita espacios: HOLAFACULTADTECNOLOGIA (22 letras).`)}
${paso(2, `Escribe la clave arriba (6 letras = 6 columnas) y el mensaje debajo por filas:<br><span class="mono">P Y T H O N<br>H O L A F A<br>C U L T A D<br>T E C N O L<br>O G I A</span><br>La última fila queda incompleta: <b>no se rellena</b> (regla del profe).`)}
${paso(3, `Numera las columnas por orden alfabético de la letra de la clave: H es la primera del abecedario → 1, N → 2, O → 3, P → 4, T → 5, Y → 6.`)}
${paso(4, `Lee cada columna de arriba abajo, en ese orden:<br>1) columna H: A T N A<br>2) columna N: A D L<br>3) columna O: F A O<br>4) columna P: H C T O<br>5) columna T: L L C I<br>6) columna Y: O U E G`)}
${paso(5, `Junta: <b>ATNAADLFAOHCTOLLCIOUEG</b>.`)}
<h3>3. ¿Y si la clave tiene letras repetidas?</h3>
<p>Ej.: CRIPTOCIFRA tiene dos C, dos I y dos R. Regla: entre letras iguales, <b>va primero la de más a la izquierda</b>. Así: A=1, C(1ª)=2, C(2ª)=3, F=4, I(1ª)=5, I(2ª)=6, O=7, P=8, R(1ª)=9, R(2ª)=10, T=11.</p>
<h3>4. ¿Cómo se descifra?</h3>
${paso(1, `Sabes el largo (22) y las columnas (6) → 22 = 3·6 + 4: las 4 primeras columnas (en posición) tienen 4 letras y las 2 últimas tienen 3.`)}
${paso(2, `Recorta el cifrado en trozos según ese largo, en el orden alfabético de la clave, y pon cada trozo en su columna.`)}
${paso(3, `Lee por filas → mensaje original.`)}
<h3>5. El código (qué hace cada parte)</h3>
<pre>orden = []
for letra in sorted(clave):          # letras de la clave en orden alfabético
    for col in range(len(clave)):    # busco en qué columna está
        if clave[col] == letra and col not in orden:
            orden.append(col); break # la de la izquierda gana
cifrado = ""
for col in orden:                    # recorro columnas en ese orden
    for i in range(col, len(mensaje), len(clave)):
        cifrado += mensaje[i]        # bajo por la columna</pre>
<p>El truco: las letras de la columna <i>col</i> están en las posiciones col, col+6, col+12, … del mensaje. Eso hace <code>range(col, len(mensaje), len(clave))</code>.</p>
<h3>6. ¿Cómo se rompe?</h3>
<p>Como las letras no cambian, el IF sale alto (delata transposición). Luego se prueban distintos números de columnas y se buscan pares comunes del idioma al reacomodar (anagramado).</p>
<h3>7. Autoevaluación</h3>
${preg(`Cifra “ABCDEF” con clave “BA”.`, `Columnas: B: A C E · A: B D F. Orden alfabético: A primero → BDF + ACE = BDFACE.`)}
`,

/* ------------------------------------------------ 21 */
'Doble transposición (1er Parcial ej.2)': `
<h3>1. ¿Qué es?</h3>
<p>Hacer la transposición por columnas <b>dos veces seguidas</b>: la salida de la ronda 1 (con la clave 1) es la entrada de la ronda 2 (con la clave 2).</p>
<h3>2. Ronda 1 completa, a mano (clave CRIPTOCIFRA, 11 columnas)</h3>
${paso(1, `Mensaje sin espacios: CADENAACIFRARDESDECRIPTOGRAFIA (30 letras).`)}
${paso(2, `Tabla de 11 columnas:<br><span class="mono">C R I P T O C I F R A<br>C A D E N A A C I F R<br>A R D E S D E C R I P<br>T O G R A F I A</span>`)}
${paso(3, `Orden alfabético (las repetidas, izquierda primero): A(col 11)=1, C(col 1)=2, C(col 7)=3, F(col 9)=4, I(col 3)=5, I(col 8)=6, O(col 6)=7, P(col 4)=8, R(col 2)=9, R(col 10)=10, T(col 5)=11.`)}
${paso(4, `Leo columnas en ese orden: col11 RP · col1 CAT · col7 AEI · col9 IR · col3 DDG · col8 CCA · col6 ADF · col4 EER · col2 ARO · col10 FI · col5 NSA.`)}
${paso(5, `Ronda 1 = <b>RPCATAEIIRDDGCCAADFEERAROFINSA</b>.`)}
<h3>3. Ronda 2 (clave PYTHON, 6 columnas)</h3>
${paso(1, `Escribo el resultado de la ronda 1 en 6 columnas (5 filas exactas de 6).`)}
${paso(2, `Orden H=1, N=2, O=3, P=4, T=5, Y=6 y leo columnas.`)}
${paso(3, `Resultado final: <b>ARARNADDRATDAASREGFOCICEIPICEF</b>. (Hazlo en el 🕹️ para ver las tablas.)`)}
<h3>4. La pregunta b): ¿son válidas las claves?</h3>
<p><b>La condición:</b> los largos de las dos claves deben ser <b>coprimos</b> (mcd = 1).</p>
<p><b>¿Por qué?</b> Si los largos comparten un factor (ej. 6 y 9, mcd = 3), las letras que estaban en la misma columna en la ronda 1 tienden a caer otra vez juntas en la ronda 2: la mezcla “se alinea” y queda una estructura que facilita romperla. Con largos coprimos la segunda tabla corta la primera de forma “cruzada” y se mezcla mucho más.</p>
<p><b>Cálculo:</b> largo(CRIPTOCIFRA) = 11, largo(PYTHON) = 6. Euclides: 11 = 1·6 + 5; 6 = 1·5 + 1; 5 = 5·1 + 0 → mcd = 1 → <b>sí son válidas</b>.</p>
<h3>5. El código del examen</h3>
<p>Es la función <code>transponer(mensaje, clave)</code> llamada dos veces: <code>ronda2 = transponer(transponer(m, clave1), clave2)</code>, más la función <code>mcd</code> para justificar validez.</p>
<h3>6. Autoevaluación</h3>
${preg(`¿Claves de largo 4 y 6 son válidas?`, `No: mcd(4, 6) = 2.`)}
${preg(`¿La doble transposición cambia las frecuencias?`, `No: sigue siendo transposición, las letras son las mismas (IF alto).`)}
`,

/* ------------------------------------------------ 22 */
'Resumen: qué rompe a cada uno': `
<h3>1. ¿Para qué es esta tabla?</h3>
<p>Para que puedas responder la pregunta típica: <b>“¿Cuál es la debilidad de X y cómo se ataca?”</b>. Cada fila es: el cifrado → su tipo → el arma que lo rompe → por qué funciona esa arma.</p>
<h3>2. Las armas del atacante, explicadas</h3>
${paso(1, `<b>Fuerza bruta:</b> probar todas las claves. Funciona cuando hay pocas (César: 25; afín: 312).`)}
${paso(2, `<b>Análisis de frecuencias:</b> funciona cuando cada letra se cifra siempre igual (monoalfabético). Aunque haya 26! ≈ 4·10<sup>26</sup> claves posibles en una sustitución general, ¡no hace falta probarlas! La E se delata sola.`)}
${paso(3, `<b>Kasiski + IC:</b> funciona cuando la clave se repite (Vigenère). Saca el largo de la clave y lo convierte en varios Césares.`)}
${paso(4, `<b>Frecuencia de dígrafos:</b> para Playfair (pares).`)}
${paso(5, `<b>IF + anagramas:</b> para transposición: el IF delata que las letras no cambiaron y luego se buscan reacomodos con sentido.`)}
${clave(`<b>Lección clave:</b> tener muchas claves NO basta. La sustitución general tiene muchísimas más claves que DES, ¡y se rompe a mano! Lo que importa es que el cifrado no deje <b>patrones</b>.`)}
<h3>3. Las lecciones que heredó la criptografía moderna</h3>
<ul><li><b>Espacio de claves grande</b> (≥ 2<sup>128</sup>) → contra fuerza bruta.</li>
<li><b>Difusión:</b> que cada letra del mensaje afecte a muchas del cifrado → contra frecuencias.</li>
<li><b>Confusión:</b> que la relación con la clave sea complicada → contra deducir la clave.</li>
<li><b>Kerckhoffs:</b> algoritmo público, clave secreta.</li>
<li><b>Claves al azar y no reutilizadas</b> → contra Kasiski y ataques de texto conocido.</li></ul>
<h3>4. La mini-pregunta del 🕹️</h3>
<p>IC = 0,077 (frecuencias de español) e IF = 11 (las letras comunes son las de siempre) → <b>transposición</b>. Si el IF fuera bajo con el mismo IC → sustitución monoalfabética. Si el IC fuera ~0,04 → Vigenère.</p>
<h3>5. Autoevaluación</h3>
${preg(`¿Por qué la sustitución general, con 26! claves, es débil?`, `Porque conserva las frecuencias: se rompe con análisis de frecuencias sin probar claves.`)}
${preg(`¿Qué tienen en común César y DES?`, `Ambos se rompen por fuerza bruta: el espacio de claves es demasiado chico para las computadoras de hoy.`)}
`

});
