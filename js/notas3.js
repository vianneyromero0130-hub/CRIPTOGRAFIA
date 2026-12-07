/* =========================================================
   notas3.js — Notas largas: Tema 4, Tema 5 y Examen
   Usa paso(), cuento(), ojo(), clave(), preg() de notas1.js
   ========================================================= */
'use strict';
Object.assign(window.NOTAS, {

/* ------------------------------------------------ 39 */
'Confusión, difusión y avalancha': `
<h3>1. ¿De dónde salen estas palabras?</h3>
<p>Claude Shannon (1949), el padre de la teoría de la información, dijo que un buen cifrado necesita dos propiedades. Todos los cifrados modernos (DES, AES) se diseñan para cumplirlas.</p>
<h3>2. Confusión 🌫️</h3>
<p><b>Qué es:</b> que la relación entre la <b>clave</b> y el cifrado sea muy complicada. Aunque el atacante tenga muchos pares (mensaje, cifrado), no debe poder “despejar” la clave como en una ecuación.</p>
${cuento(`En César, si ves que A se volvió D, ya sabes la clave (3): la relación es simplísima. En un cifrado con confusión, cambiar la clave un poquito cambia el resultado de forma impredecible, como mezclar pinturas: no puedes adivinar qué colores se usaron mirando el resultado.`)}
<p><b>Cómo se logra:</b> con <b>sustituciones no lineales</b>, las “cajas S” (S-box): tablas donde cada byte se cambia por otro sin ninguna fórmula simple. En AES: <b>SubBytes</b>.</p>
<h3>3. Difusión 💨</h3>
<p><b>Qué es:</b> que cada parte del <b>mensaje</b> influya en muchas partes del cifrado, para que las estadísticas del idioma (frecuencias) se diluyan.</p>
${cuento(`Una gota de tinta en un vaso de agua: al principio está en un punto, pero al revolver se reparte por todo el vaso. La difusión “revuelve” cada letra por todo el bloque.`)}
<p><b>Cómo se logra:</b> con <b>permutaciones y mezclas lineales</b>. En AES: <b>ShiftRows</b> (mueve bytes de lugar) y <b>MixColumns</b> (mezcla los 4 bytes de cada columna).</p>
<h3>4. Efecto avalancha 🏔️</h3>
<p>Es la prueba de que hay buena difusión y confusión: cambias <b>1 bit</b> del mensaje (o de la clave) y cambia <b>aproximadamente la mitad</b> de los bits del cifrado (≈ 50%). Ni muy poco (se notaría el patrón) ni todos (sería solo invertir).</p>
<p>Puedes verlo en vivo en la diapositiva de SHA-256 (Tema 5): cambias una letra y el hash cambia por completo.</p>
<h3>5. ¿Por qué los clásicos fallaban?</h3>
<p>César: cero difusión (cada letra solo afecta a sí misma) y confusión mínima. Transposición: algo de difusión pero sin confusión (las letras no cambian). Por eso los modernos combinan sustitución + transposición <b>muchas veces</b> (rondas).</p>
<h3>6. Lo que el profe espera que sepas hacer en este tema</h3>
<ul><li>Explicar DES/3DES y una ronda de AES.</li><li>Elegir algoritmo y modo para un caso (seguridad vs velocidad).</li><li>Explicar por qué ECB filtra patrones y por qué no se repite el IV/nonce.</li><li>Usar bibliotecas estándar en vez de inventar cifrados propios.</li></ul>
<h3>7. Autoevaluación</h3>
${preg(`¿Qué paso de AES aporta confusión?`, `SubBytes (la caja S no lineal).`)}
${preg(`Si cambias 1 bit del mensaje y cambian solo 2 bits del cifrado, ¿qué falta?`, `Difusión / efecto avalancha.`)}
`,

/* ------------------------------------------------ 40 */
'DES y 3DES': `
<h3>1. DES (Data Encryption Standard, 1977)</h3>
${paso(1, `Bloque de <b>64 bits</b> (8 bytes).`)}
${paso(2, `Clave de 64 bits, de los cuales <b>8 son de paridad</b> (control de errores) → <b>56 bits efectivos</b>.`)}
${paso(3, `<b>16 rondas</b> con estructura de <b>red de Feistel</b>.`)}
<h4>¿Qué es una red de Feistel? (explicado simple)</h4>
${cuento(`Partes el bloque en dos mitades: Izquierda (I) y Derecha (D). En cada ronda: la nueva I es la D vieja; la nueva D es la I vieja ⊕ F(D vieja, clave de ronda). F es una función complicada (con cajas S). Lo genial: para descifrar haces exactamente lo mismo con las claves de ronda al revés, ¡y F ni siquiera necesita poder deshacerse! Gracias al XOR.`)}
<h3>2. ¿Por qué DES ya no sirve?</h3>
<p>2⁵⁶ ≈ 7,2·10¹⁶ claves. En 1998 la máquina “Deep Crack” lo rompió en 56 horas; hoy, con hardware especializado, en menos de un día (la tabla dice ≈ 20 horas). No es que tenga un error matemático: <b>la clave es corta</b>.</p>
<h3>3. 3DES: DES tres veces (modo EDE)</h3>
<p class="mono">C = E_K3( D_K2( E_K1(P) ) )</p>
${paso(1, `<b>E</b>ncriptar con K1.`)}
${paso(2, `<b>D</b>escifrar con K2 (¡con otra clave, así que en realidad desordena más!).`)}
${paso(3, `<b>E</b>ncriptar con K3.`)}
<p>Para descifrar: P = D_K1( E_K2( D_K3(C) ) ), todo al revés.</p>
<p><b>Opciones de clave:</b> 3 claves distintas = 168 bits (seguridad real ~112 por el ataque de encuentro a medio camino); K1 = K3 = 112 bits (seguridad ~80).</p>
<h3>4. ¿Por qué el paso del medio es DEScifrar?</h3>
<p><b>Compatibilidad.</b> Si pones K1 = K2 = K3 = K: E_K(D_K(E_K(P))) = E_K(P) → es DES simple. Así un equipo con 3DES podía hablar con uno viejo que solo tenía DES, sin cambiar nada.</p>
<h3>5. ¿Por qué no 2DES (DES dos veces)?</h3>
<p>Por el ataque de <b>encuentro a medio camino (meet-in-the-middle)</b>: el atacante cifra el mensaje conocido con todas las K1 posibles (2⁵⁶) y guarda los resultados; luego descifra el cifrado con todas las K2 (2⁵⁶) y busca coincidencias en el medio. Costo ≈ 2⁵⁷, casi igual que DES simple. Por eso se saltó directo a 3 veces.</p>
<h3>6. Otros ataques (nombres para reconocer)</h3>
<ul><li><b>Criptoanálisis diferencial</b> (Biham y Shamir, 1990): estudia cómo diferencias en la entrada se propagan. DES ya estaba diseñado para resistirlo.</li><li><b>Criptoanálisis lineal</b> (Matsui, 1993): aproximaciones lineales; rompió DES con 2⁴³ pares conocidos.</li></ul>
<h3>7. El código</h3>
<p>Hace el 3DES “a mano” con tres objetos DES en modo ECB: cifra con K1, descifra con K2, cifra con K3. El resultado es igual que <code>DES3.new(K1+K2+K3, DES3.MODE_ECB)</code>. Se usa <code>pad(m, 8)</code> porque el bloque de DES es de 8 bytes.</p>
<h3>8. Autoevaluación</h3>
${preg(`¿Cuántos bits efectivos tiene la clave de DES y por qué no 64?`, `56; 8 bits son de paridad.`)}
${preg(`¿Qué pasa con 3DES si K1 = K2 = K3?`, `Se reduce a DES simple (compatibilidad).`)}
`,

/* ------------------------------------------------ 41 */
'AES por dentro': `
<h3>1. Datos básicos</h3>
<p>AES (Rijndael, creado por los belgas Daemen y Rijmen) ganó un concurso público del NIST y es el estándar desde 2001 (FIPS 197).</p>
${paso(1, `Bloque de <b>128 bits = 16 bytes</b>, siempre.`)}
${paso(2, `Clave de 128, 192 o 256 bits → <b>10, 12 o 14 rondas</b>.`)}
${paso(3, `Los 16 bytes se acomodan en una cajita de <b>4×4</b> llamada <b>estado</b>, llenada <b>por columnas</b> (byte 0, 1, 2, 3 en la primera columna, etc.).`)}
<h3>2. Los 4 pasos de una ronda (lo que hace el 🕹️)</h3>
${paso(`1`, `<b>SubBytes (sustitución):</b> cada uno de los 16 bytes se cambia por otro usando la <b>S-box</b>, una tabla fija de 256 entradas. Ej.: 0x00 → 0x63, 0x53 → 0xED. Aporta <b>confusión</b> (no lineal). La tabla se construye con el inverso en un campo finito, por eso es tan “desordenada”.`)}
${paso(`2`, `<b>ShiftRows (transposición):</b> la fila 0 no se mueve; la fila 1 rota 1 lugar a la izquierda; la fila 2, 2 lugares; la fila 3, 3 lugares. Así los bytes de una columna se reparten en columnas distintas. Aporta <b>difusión</b> entre columnas.`)}
${paso(`3`, `<b>MixColumns (mezcla):</b> cada columna de 4 bytes se multiplica por una matriz fija (en el campo GF(2⁸), donde “sumar” es XOR). Cada byte de salida depende de los 4 de entrada. Aporta <b>difusión</b> dentro de la columna. Después de 2 rondas, cada byte depende de los 16.`)}
${paso(`4`, `<b>AddRoundKey (la clave):</b> XOR del estado con la <b>clave de ronda</b> (16 bytes). Es el único paso que usa la clave: sin él, cualquiera podría deshacer los otros tres.`)}
<h3>3. El orden completo de AES-128</h3>
<p class="mono">AddRoundKey(K0)<br>9 rondas: SubBytes → ShiftRows → MixColumns → AddRoundKey(Ki)<br>Última: SubBytes → ShiftRows → AddRoundKey(K10)  (sin MixColumns)</p>
<p><b>¿Por qué 11 claves de ronda para 10 rondas?</b> Porque hay un AddRoundKey extra al principio (K0 = la clave original). Las demás se generan con la <b>expansión de clave</b> (key schedule).</p>
<p><b>¿Por qué la última no tiene MixColumns?</b> Porque no agregaría seguridad (es lineal y se podría “pelar”) y así el descifrado queda simétrico.</p>
<h3>4. ¿Por qué AES y no otro?</h3>
<ul><li>Sin ataques prácticos conocidos (los mejores ganan apenas unos bits).</li><li>Muy rápido: los procesadores tienen instrucciones especiales (AES-NI).</li><li>Público y revisado por todo el mundo (Kerckhoffs).</li></ul>
<h3>5. Autoevaluación</h3>
${preg(`¿Cuántas rondas tiene AES-256?`, `14.`)}
${preg(`¿Cuál es el único paso de la ronda que usa la clave?`, `AddRoundKey.`)}
${preg(`¿Cuánto rota la fila 3 en ShiftRows?`, `3 posiciones a la izquierda.`)}
`,

/* ------------------------------------------------ 42 */
'Relleno PKCS#7': `
<h3>1. ¿Por qué hace falta relleno?</h3>
<p>Los cifrados de bloque (AES, DES) solo procesan bloques completos (16 u 8 bytes). Si el mensaje mide 37 bytes, con bloques de 16 tengo 2 bloques completos (32 bytes) y sobran 5 bytes → al último bloque le faltan 11.</p>
<h3>2. La regla de PKCS#7 (una sola)</h3>
${clave(`Si faltan <b>N</b> bytes, agrego <b>N bytes con el valor N</b>.`)}
${paso(1, `Calcula N = bloque − (largo mod bloque).`)}
${paso(2, `37 bytes, bloque 16: 37 mod 16 = 5 → N = 16 − 5 = <b>11</b> → agrego 11 bytes de valor 0x0B (11 en hex).`)}
${paso(3, `15 bytes, bloque 16: N = 1 → agrego 1 byte 0x01.`)}
${paso(4, `32 bytes, bloque 16: 32 mod 16 = 0 → N = 16 → ¡agrego un bloque <b>entero</b> de 16 bytes 0x10!`)}
<h3>3. ¿Por qué agregar un bloque entero si ya está justo?</h3>
${cuento(`El que descifra mira el <b>último byte</b> para saber cuánto relleno quitar. Si el mensaje terminara en la letra cuyo byte es 0x01 y no agregaras nada, el receptor pensaría “es relleno de 1 byte” y borraría una letra de verdad. Agregando siempre relleno, el último byte SIEMPRE indica relleno, sin ambigüedad.`)}
<h3>4. Cómo se quita</h3>
${paso(1, `Leo el último byte: vale N.`)}
${paso(2, `Verifico que los últimos N bytes valgan todos N (si no, el relleno es inválido → error).`)}
${paso(3, `Los borro.`)}
<h3>5. El error de la diapositiva del curso</h3>
<p>La diapositiva original dice “16 bytes con valor 0x08” para un mensaje exacto: está mal, debe ser <b>0x10</b> (= 16). Y para DES el bloque es de <b>8</b> bytes, no de 16. Si te lo preguntan, responde lo correcto y, si puedes, explica por qué.</p>
<p><b>PKCS#5 vs PKCS#7:</b> PKCS#5 es el mismo método pero definido solo para bloques de 8 bytes; PKCS#7 sirve para bloques de 1 a 255 bytes.</p>
<h3>6. Peligro: el padding oracle</h3>
<p>Si un servidor responde distinto cuando el relleno es inválido (“error de padding”) que cuando es válido pero el mensaje está mal, un atacante puede modificar el cifrado byte a byte y, mirando las respuestas, descifrarlo completo (Vaudenay, 2002). Solución: autenticar (MAC) antes de descifrar, o usar GCM.</p>
<h3>7. Autoevaluación</h3>
${preg(`Mensaje de 20 bytes, bloque 8. ¿Qué relleno?`, `20 mod 8 = 4 → N = 4 → 04 04 04 04.`)}
${preg(`Mensaje de 16 bytes, bloque 8.`, `16 mod 8 = 0 → bloque entero: 8 bytes 0x08.`)}
`,

/* ------------------------------------------------ 43 */
'Modos de operación: ECB vs CBC': `
<h3>1. ¿Qué es un “modo de operación”?</h3>
<p>AES solo sabe cifrar <b>un</b> bloque de 16 bytes. Un mensaje real tiene muchos bloques. El modo es la <b>regla para encadenar</b> los bloques.</p>
<h3>2. ECB (Electronic Code Book): cada bloque solo</h3>
${paso(1, `Cᵢ = AES(K, Pᵢ). Cada bloque se cifra por separado, sin mirar a los demás.`)}
${paso(2, `<b>Problema:</b> dos bloques iguales dan cifrados iguales. En la imagen, todos los pedazos blancos son iguales → se cifran igual → se ve la silueta de la carita. ¡Se filtra el patrón aunque no se sepa la clave!`)}
${cuento(`Es como un diccionario secreto fijo: “HOLA” siempre se traduce como “XQ7P”. Aunque no sepas el diccionario, si ves “XQ7P” muchas veces sabes que es la misma palabra repetida.`)}
<h3>3. CBC (Cipher Block Chaining): cada bloque se mezcla con el anterior</h3>
${paso(1, `Antes de cifrar, cada bloque se mezcla (XOR) con el <b>cifrado del bloque anterior</b>: Cᵢ = AES(K, Pᵢ ⊕ Cᵢ₋₁).`)}
${paso(2, `Para el primer bloque no hay anterior → se usa un <b>IV</b> (vector de inicialización) aleatorio: C₀ = IV.`)}
${paso(3, `Resultado: aunque dos bloques del mensaje sean iguales, lo que entra a AES es distinto → cifrados distintos → ruido total en la imagen.`)}
${paso(4, `Descifrar: Pᵢ = AES⁻¹(K, Cᵢ) ⊕ Cᵢ₋₁.`)}
<h3>4. Los otros modos de la tabla</h3>
${paso(`CFB`, `Cifra el bloque anterior y lo usa como “tira” para XOR con el mensaje. Convierte el bloque en algo parecido a flujo.`)}
${paso(`OFB`, `Cifra el IV una y otra vez (Oᵢ = AES(Oᵢ₋₁)) y usa esa secuencia como tira para XOR. No depende del mensaje.`)}
${paso(`CTR`, `Cifra un contador (nonce ‖ 1, nonce ‖ 2, …) y hace XOR con el mensaje. Ventajas: paralelo, sin relleno, acceso aleatorio. Es la base de <b>GCM</b>.`)}
<p><b>Relleno:</b> ECB y CBC necesitan relleno (cifran bloques completos); CFB, OFB y CTR no (hacen XOR byte a byte).</p>
<h3>5. El IV / nonce: público pero impredecible</h3>
<ul><li><b>No es secreto:</b> se manda junto al cifrado (el receptor lo necesita).</li><li><b>Debe ser aleatorio</b> (CBC) o <b>único</b> (CTR/GCM) para cada mensaje con la misma clave.</li><li><b>Reusar el nonce en CTR:</b> C₁ ⊕ C₂ = P₁ ⊕ P₂ → la clave desaparece y con un mensaje conocido sale el otro.</li><li><b>IV predecible en CBC:</b> ataque <b>BEAST</b> (2011, contra TLS 1.0).</li><li><b>Errores de relleno distinguibles:</b> ataque <b>padding oracle</b>.</li></ul>
<h3>6. Autoevaluación</h3>
${preg(`¿Por qué ECB filtra la silueta de una imagen?`, `Porque bloques iguales de la imagen producen bloques cifrados iguales.`)}
${preg(`¿El IV debe mantenerse secreto?`, `No, pero debe ser aleatorio/único y no repetirse con la misma clave.`)}
`,

/* ------------------------------------------------ 44 */
'AES en Python y cómo elegir': `
<h3>1. El código de AES-CBC (pycryptodome), línea por línea</h3>
${paso(1, `<code>clave = get_random_bytes(32)</code>: 32 bytes al azar con un generador criptográfico → AES-256. (16 = AES-128, 24 = AES-192.)`)}
${paso(2, `<code>iv = get_random_bytes(16)</code>: IV de 16 bytes (el tamaño del bloque), nuevo para cada mensaje.`)}
${paso(3, `<code>pad(b'hola', 16)</code>: rellena con PKCS#7 a 16 bytes (b'hola' + 12 bytes 0x0C).`)}
${paso(4, `<code>AES.new(clave, AES.MODE_CBC, iv).encrypt(...)</code>: crea el cifrador y cifra.`)}
${paso(5, `Para descifrar se crea otro objeto <b>con el mismo IV</b>, se descifra y se quita el relleno con <code>unpad(…, 16)</code>.`)}
${ojo(`El IV se debe guardar/enviar junto al cifrado (normalmente pegado al principio). Sin el IV no se puede descifrar el primer bloque.`)}
<h3>2. AES-GCM (lo moderno recomendado)</h3>
<p>GCM = CTR (cifrado) + un sello de autenticación (tag). Es <b>AEAD</b>: “cifrado autenticado con datos asociados”.</p>
${paso(1, `<code>nonce = os.urandom(12)</code>: 12 bytes, ÚNICO por mensaje.`)}
${paso(2, `<code>encrypt(nonce, mensaje, cabecera)</code>: cifra el mensaje y autentica también la “cabecera” (datos que van en claro pero que nadie debe poder cambiar, como un ID).`)}
${paso(3, `<code>decrypt(...)</code>: si alguien cambió un solo bit del cifrado, del nonce o de la cabecera, lanza <code>InvalidTag</code> y no devuelve nada.`)}
<p><b>¿Por qué es mejor que CBC?</b> Porque da confidencialidad <b>e</b> integridad en un solo paso, no necesita relleno (no hay padding oracle) y es paralelo.</p>
<h3>3. Las 5 buenas prácticas, con su porqué</h3>
${paso(1, `<b>No inventar cifrados:</b> los algoritmos caseros casi siempre tienen fallas que no ves. Usa bibliotecas revisadas.`)}
${paso(2, `<b>Claves del generador criptográfico y fuera del código:</b> si la clave está escrita en el programa, cualquiera que vea el código (GitHub) la tiene.`)}
${paso(3, `<b>AES ≥ 128 y preferir AEAD</b> (GCM, ChaCha20-Poly1305).`)}
${paso(4, `<b>Nunca ECB;</b> si CBC, IV aleatorio + MAC.`)}
${paso(5, `<b>Nonce único</b> por mensaje.`)}
<h3>4. La pregunta del 🕹️ (fotos con ECB)</h3>
<p>Cambiar a DES empeora (56 bits). Mantener ECB con clave más larga no arregla nada: los patrones siguen viéndose. La respuesta correcta es <b>AES-GCM con nonce aleatorio por foto</b>: oculta patrones y detecta modificaciones.</p>
<h3>5. Autoevaluación</h3>
${preg(`¿Cuántos bytes de clave para AES-128?`, `16.`)}
${preg(`¿Qué pasa en GCM si alguien cambia un byte del cifrado?`, `El descifrado falla con InvalidTag.`)}
`,

/* ------------------------------------------------ 45 */
'Hash: la huella digital': `
<h3>1. ¿Qué es una función hash?</h3>
${cuento(`Una licuadora mágica: metes cualquier fruta (un texto, una foto, una película) y siempre sale un vaso de jugo del <b>mismo tamaño</b>. Si metes exactamente la misma fruta, sale exactamente el mismo jugo. Pero del jugo no puedes reconstruir la fruta.`)}
<p>SHA-256 siempre da <b>256 bits</b> = 32 bytes = 64 caracteres hex, aunque la entrada sea una letra o un archivo de 10 GB.</p>
<h3>2. Las propiedades, una por una</h3>
${paso(1, `<b>Determinista y tamaño fijo:</b> misma entrada → mismo hash, siempre de 256 bits.`)}
${paso(2, `<b>Rápida de calcular.</b>`)}
${paso(3, `<b>Una sola vía (resistencia a preimagen):</b> dado un hash, no se puede encontrar un mensaje que lo produzca (habría que probar ~2²⁵⁶ opciones).`)}
${paso(4, `<b>Resistencia a segunda preimagen:</b> dado un mensaje, no se puede encontrar OTRO con el mismo hash.`)}
${paso(5, `<b>Resistencia a colisiones:</b> no se pueden encontrar dos mensajes cualesquiera con el mismo hash. Por la <b>paradoja del cumpleaños</b> esto cuesta ~2<sup>n/2</sup> (2¹²⁸ para SHA-256), no 2ⁿ.`)}
${paso(6, `<b>Efecto avalancha:</b> cambia una letra → cambia ~la mitad de los bits (pruébalo en el 🕹️).`)}
<h3>3. ¿Qué es la paradoja del cumpleaños?</h3>
<p>En un grupo de solo 23 personas, hay más de 50% de probabilidad de que dos cumplan años el mismo día (de 365). Parece poco, pero son muchísimos <b>pares</b>. Con hashes igual: para encontrar dos mensajes con el mismo hash de n bits basta probar ~2<sup>n/2</sup>. Por eso los hashes son largos.</p>
<h3>4. ¿Cuáles usar?</h3>
<table><tr><th>Hash</th><th>Bits</th><th>Estado</th></tr><tr><td>MD5</td><td>128</td><td class="rd">roto (colisiones en segundos)</td></tr><tr><td>SHA-1</td><td>160</td><td class="rd">roto (colisión práctica 2017)</td></tr><tr><td>SHA-256 / SHA-3</td><td>256</td><td class="gr">seguro</td></tr></table>
<h3>5. ¿Para qué se usa?</h3>
<ul><li><b>Integridad de archivos:</b> comparas el hash de lo que descargaste con el publicado.</li><li><b>Contraseñas:</b> el servidor guarda el hash (con sal y lento: PBKDF2, bcrypt, Argon2), no la contraseña.</li><li><b>Firmas digitales:</b> se firma el hash, no el documento entero.</li><li><b>Blockchain</b>, Git, etc.</li></ul>
<p>En Python: <code>hashlib.sha256(b"hola").hexdigest()</code>.</p>
${ojo(`Un hash solo NO da autenticidad: un atacante cambia el mensaje y recalcula el hash. Para eso existe HMAC (siguiente diapositiva).`)}
<h3>6. Autoevaluación</h3>
${preg(`¿Cuántos caracteres hex tiene un SHA-256?`, `64.`)}
${preg(`¿Un hash es cifrado?`, `No: no tiene clave ni se puede “descifrar”.`)}
`,

/* ------------------------------------------------ 46 */
'HMAC, PBKDF2 y Fernet': `
<h3>1. HMAC: el sello con clave</h3>
<p><b>Problema:</b> si mando “mensaje + hash”, un atacante cambia el mensaje y calcula el nuevo hash. Nadie se da cuenta.</p>
<p><b>Solución:</b> HMAC = hash mezclado con una <b>clave secreta</b>: HMAC(K, m) = H((K ⊕ opad) ‖ H((K ⊕ ipad) ‖ m)). Sin la clave no se puede fabricar un sello válido.</p>
${paso(1, `El emisor calcula tag = HMAC(K, mensaje) y manda mensaje + tag.`)}
${paso(2, `El receptor recalcula HMAC(K, mensaje recibido) y compara con el tag.`)}
${paso(3, `Iguales → nadie lo tocó y lo mandó alguien que tiene K. Distintos → rechazar.`)}
<p>Da <b>integridad + autenticidad</b>. No da no repudio (los dos tienen K).</p>
<h3>2. ¿En qué orden cifrar y autenticar? Encrypt-then-MAC</h3>
${paso(1, `Primero <b>cifrar</b> el mensaje → C.`)}
${paso(2, `Después calcular <b>HMAC sobre C</b> (con una clave distinta a la del cifrado).`)}
${paso(3, `Al recibir: verificar el HMAC <b>antes</b> de descifrar. Si falla, ni se intenta descifrar → se evitan ataques como padding oracle.`)}
<h3>3. PBKDF2: de contraseña a clave</h3>
<p><b>Problema:</b> “perro123” no sirve como clave AES: es corta, no tiene 32 bytes y se adivina con diccionarios.</p>
${paso(1, `<b>Sal (salt):</b> 16 bytes aleatorios, públicos, distintos para cada usuario/archivo. Hace que dos personas con la misma contraseña tengan claves distintas y que no sirvan tablas precalculadas (rainbow tables).`)}
${paso(2, `<b>Iteraciones:</b> aplica HMAC-SHA256 600 000 veces. Para ti es medio segundo una vez; para un atacante que prueba millones de contraseñas, es 600 000 veces más lento cada intento (<i>key stretching</i>).`)}
${paso(3, `Salida: 32 bytes con aspecto aleatorio → clave AES o clave Fernet.`)}
<h3>4. Fernet: todo en una cajita</h3>
<p>Fernet (de la biblioteca <code>cryptography</code>) junta AES-128-CBC + HMAC-SHA256 con el orden correcto, para que no te equivoques.</p>
${paso(1, `<b>Clave de 32 bytes:</b> 16 para firmar (HMAC) + 16 para cifrar (AES).`)}
${paso(2, `<b>Token:</b> versión (1 byte) ‖ timestamp (8 bytes) ‖ IV (16) ‖ cifrado ‖ HMAC (32), todo en Base64 url-safe.`)}
${paso(3, `<b>Mismo mensaje, tokens distintos:</b> porque el IV es aleatorio cada vez.`)}
${paso(4, `<b>Clave equivocada o token modificado:</b> <code>InvalidToken</code>. No existe descifrar “casi bien”.`)}
${paso(5, `<b>ttl:</b> con el timestamp puedes rechazar tokens viejos (<code>f.decrypt(token, ttl=60)</code>).`)}
<p><b>Límites:</b> no oculta el tamaño ni la hora; carga todo en memoria (no para archivos gigantes); sigue siendo simétrico (los dos necesitan la clave).</p>
<h3>5. Autoevaluación</h3>
${preg(`¿Para qué sirve la sal?`, `Para que la misma contraseña dé claves distintas y no sirvan tablas precalculadas.`)}
${preg(`¿Qué hace Fernet si cambias un byte del token?`, `Falla con InvalidToken (el HMAC no coincide).`)}
`,

/* ------------------------------------------------ 47 */
'Números aleatorios': `
<h3>1. ¿Por qué importa el azar?</h3>
<p>Claves, IVs, nonces, sales, primos de RSA: todo sale de números aleatorios. Si el atacante puede <b>predecir</b> esos números, no necesita romper AES ni factorizar: simplemente adivina la clave.</p>
<h3>2. TRNG vs PRNG</h3>
${paso(1, `<b>TRNG (verdadero):</b> mide algo físico impredecible: ruido eléctrico, tiempos del disco, movimiento del mouse. Es lento.`)}
${paso(2, `<b>PRNG (seudoaleatorio):</b> una fórmula que, a partir de una <b>semilla</b>, produce números que <i>parecen</i> al azar. Rápido, pero si sabes la semilla (o ves suficientes salidas) predices todo.`)}
${paso(3, `<b>CSPRNG (criptográficamente seguro):</b> un PRNG diseñado para que, aunque veas muchas salidas, no puedas predecir la siguiente. Se alimenta del TRNG del sistema. Es el que se usa para claves.`)}
<h3>3. El generador congruencial lineal (el 🕹️)</h3>
<p class="mono">xₙ₊₁ = (a · xₙ + c) mod m</p>
<p>Ejemplo con a = 5, c = 3, m = 16, semilla x₀ = 7:</p>
<p class="mono">7 → 6 → 1 → 8 → 11 → 10 → 5 → 12 → 15 → 14 → 9 → 0 → 3 → 2 → 13 → 4 → 7 → …</p>
${paso(1, `Parece desordenado… pero después de 16 números <b>se repite exactamente</b> (período 16).`)}
${paso(2, `Si ves tres números seguidos, puedes despejar a y c (con inversos modulares, Tema 3) y predecir todos los siguientes.`)}
<p>Por eso los LCG sirven para juegos y simulaciones, <b>nunca</b> para criptografía.</p>
<h3>4. Las reglas en Python</h3>
<table><tr><th>Usar para claves</th><th>NO usar para claves</th></tr><tr><td><code>secrets</code>, <code>os.urandom</code>, <code>get_random_bytes</code></td><td><code>random</code> (Mersenne Twister: con 624 salidas se predice todo)</td></tr></table>
<h3>5. Consecuencia real</h3>
<p>Dispositivos con poco azar al arrancar generaron primos repetidos → claves RSA que comparten un primo → rotas con un simple mcd (lo de la Tarea 4).</p>
<h3>6. Autoevaluación</h3>
${preg(`¿Por qué no usar random.randint para una clave AES?`, `Porque es un PRNG predecible; un atacante puede reconstruir su estado y adivinar la clave.`)}
`,

/* ------------------------------------------------ 48 */
'Recetario: si te piden X, haz Y': `
<h3>1. ¿Cómo usar esta tabla en el examen?</h3>
<p>Lee el enunciado y busca la <b>palabra clave</b> (Base64, inverso, sistema, exponente válido, descifrar…). La fila correspondiente te dice el orden de los pasos. Sigue el orden <b>sin saltarte la comprobación</b>.</p>
<h3>2. Las filas más importantes, con un mini ejemplo cada una</h3>
${paso(1, `<b>Inverso manual:</b> “Halle 9⁻¹ mod 25” → mcd(9, 25) = 1 → Euclides bajando (25 = 2·9 + 7; 9 = 7 + 2; 7 = 3·2 + 1) → subiendo (1 = 4·25 − 11·9) → −11 + 25 = 14 → 9·14 = 126 ≡ 1 ✔.`)}
${paso(2, `<b>Potencia:</b> “8²²² mod 15” → φ(15) = 8 → 222 mod 8 = 6 → 8⁶ ≡ 4.`)}
${paso(3, `<b>Sistema:</b> resuelve cada ecuación (particulares) → sustitución x = m₁a + r₁ → x ≡ X (mod N) → mete X en las originales.`)}
${paso(4, `<b>RSA completo:</b> primos → n → φ → e válido (mcd = 1) → d = e⁻¹ mod φ → pow(c, d, n) → letra.`)}
${paso(5, `<b>Bytes:</b> Base64 → hex → bytes → probar 256 claves → filtro “crypto{”.`)}
<h3>3. Errores que más bajan puntos (y cómo evitarlos)</h3>
<ul><li>Calcular d módulo <b>n</b> en vez de módulo <b>φ</b>. → d siempre es inverso módulo φ.</li>
<li>Olvidar sumar el módulo a un inverso negativo.</li>
<li>Usar A = 1 cuando el profe usa A = 0 (o al revés).</li>
<li>Usar alfabeto de 26 cuando era de 27 (con Ñ).</li>
<li>No verificar coprimos antes de aplicar Euler o el TCR.</li>
<li>Python: escribir <code>^</code> pensando que es potencia (es XOR).</li></ul>
<h3>4. Las reglas del profe</h3>
<p>“Funciones no estudiadas en clase no son válidas”: usa solo <code>for</code>, <code>while</code>, <code>if</code>, <code>%</code>, <code>//</code>, <code>pow</code>, <code>ord</code>, <code>chr</code>, listas, <code>base64</code>, <code>bytes.fromhex</code> y tus funciones (mcd, egcd, inverso, es_primo / miller_rabin, transponer). “No se aceptan ejercicios generados por IA”: escribe el código con tus nombres de variables y comentarios, entendiendo cada línea.</p>
`,

/* ------------------------------------------------ 49 */
'Primer Parcial resuelto': `
<h3>1. ¿Qué evaluó este examen?</h3>
<p>Temas 1 y 2: teoría (sustitución vs transposición), una técnica clásica en Python (doble transposición) y dos ejercicios de bytes (XOR y suma). Cada respuesta tiene su diapositiva con la explicación larga.</p>
<h3>2. Pregunta por pregunta, cómo pensar</h3>
${paso(1, `<b>(15 pts) Teoría:</b> definir con tus palabras (sustitución cambia <b>quién</b> es cada letra, transposición cambia <b>dónde</b> está), dar un ejemplo de cada uno con un mini cifrado, y explicar que en transposición <b>el IF queda alto</b> porque las frecuencias no cambian.`)}
${paso(2, `<b>(30 pts) Doble transposición:</b> quitar espacios → tabla con clave 1 (columnas en orden alfabético, repetidas de izquierda a derecha) → leer → tabla con clave 2 → leer → ARARNADDRATDAASREGFOCICEIPICEF. Validez: largos 11 y 6, mcd = 1 → válidas.`)}
${paso(3, `<b>(25 pts) XOR 1 byte:</b> Base64 → hex → bytes → 256 claves → k = 90 → crypto{combinando_capas_de_cifrado}. Truco a mano: 0x39 ⊕ 'c' = 57 ⊕ 99 = 90.`)}
${paso(4, `<b>(30 pts) Suma mod 256:</b> hex → bytes → (b − k) % 256 → k = 37 → crypto{suma_no_es_xor}. Truco: 0x88 − 'c' = 136 − 99 = 37.`)}
<h3>3. Lección del examen</h3>
<p>El profe <b>apila capas</b> y espera que las reconozcas. Siempre: decodifica → mira si sigue siendo hex → recién ahí rompe el cifrado. Y en la teoría, siempre relaciona con frecuencias.</p>
<h3>4. Para practicar</h3>
${preg(`Si la bandera estuviera cifrada con XOR de 1 byte pero sin capas (directo en hex) y el primer byte fuera 0x22, ¿cuál es k?`, `0x22 = 34; 34 ⊕ 99 = 00100010 ⊕ 01100011 = 01000001 = 65.`)}
`,

/* ------------------------------------------------ 50 */
'Segundo Parcial resuelto': `
<h3>1. ¿Qué evaluó este examen?</h3>
<p>Todo el Tema 3: inverso, Euler, sistema de congruencias, cifrado por congruencias y RSA con primos grandes.</p>
<h3>2. Pregunta por pregunta</h3>
${paso(`1a`, `<b>Inverso 9⁻¹ mod 25:</b> 25 = 2·9 + 7 · 9 = 1·7 + 2 · 7 = 3·2 + 1. Subida: 1 = 7 − 3·2 = 7 − 3(9 − 7) = 4·7 − 3·9 = 4(25 − 2·9) − 3·9 = 4·25 − 11·9 → −11 + 25 = <b>14</b>.`)}
${paso(`1b`, `<b>8²²² mod 15:</b> φ(15) = 8, mcd(8, 15) = 1 → 222 mod 8 = 6 → 8⁶ = (8²)³ ≡ 4³ = 64 ≡ <b>4</b>.`)}
${paso(`2a`, `<b>Sistema:</b> particulares 4 (mod 7), 3 (mod 11), 8 (mod 13) → x = 7a + 4 → a ≡ 3 → x = 77b + 25 → b ≡ 4 → <b>x ≡ 333 (mod 1001)</b>.`)}
${paso(`2b`, `<b>Descifrar:</b> para cada C del arreglo: (C − 4) mod 7, (C − 3) mod 11, (C − 8) mod 13 → TCR → número → letra. Ej. 351 → 4, 7, 5 → 18 = S. Todo: <b>SEGUNDOPARCIALCRIPTO</b>.`)}
${paso(`3`, `<b>RSA:</b> Miller-Rabin en los 20 números → p = 487690648866877, q = 573402081616921 → φ = (p−1)(q−1) → contar exponentes válidos hasta la posición pedida (los datos funcionan con la posición 1000, e = 5273) → d = e⁻¹ mod φ → cada '0x…' con int(x, 16) → pow(c, d, n) → <b>TECNOLOGIA</b>.`)}
<h3>3. Sobre el código de teorema_chino</h3>
<p>Es el TCR “a lo bruto” pero correcto: empieza con x = r₁ y va sumando el producto de los módulos ya usados (paso) hasta que x cumple la siguiente congruencia. Funciona porque sumar múltiplos de m₁ no rompe la primera congruencia. Es fácil de explicar y usa solo while y %.</p>
<h3>4. Para practicar</h3>
${preg(`Descifra el segundo número, 337.`, `(337−4) mod 7 = 4; (337−3) mod 11 = 4; (337−8) mod 13 = 4 → x = 4 → E.`)}
`,

/* ------------------------------------------------ 51 */
'Examen Final resuelto': `
<h3>1. ¿Qué evaluó?</h3>
<p>RSA en tres formas: con TCR (35 pts), análisis de exponentes (35 pts) y combinado con un sistema de congruencias (30 pts).</p>
<h3>2. Resumen de cada pregunta</h3>
${paso(1, `<b>RSA + TCR:</b> φ = 192, d = 77 (manual). Exponentes reducidos 5 (mod 12) y 13 (mod 16). 163 → 11 y 11 → L; 140 → 4 y 4 → E; 215 → 11 y 7 → 24 → Y. <b>LEY</b>. (Ver nota de “RSA descifrando con TCR” para cada potencia.)`)}
${paso(2, `<b>Exponentes con p=11, q=13:</b> 31 válidos, 15 con e = d (e² ≡ 1 mod 120), 87 no válidos con choques, e = 53 / d = 77, CLAVE → [19, 33, 0, 21, 75].`)}
${paso(3, `<b>RSA con sistema:</b> el sistema da e = 1003 (mod 1287). Los primos de la lista que multiplicados dan 47053 son 211 y 223. φ = 210·222 = 46620. mcd(1003, 46620) = 1 → válido. d = 29887 (1003·29887 = 29976661 = 643·46620 + 1). Descifrar → 18, 4, 6, 20, 17, 14 → <b>SEGURO</b>.`)}
<h3>3. El código de la pregunta 3, por bloques</h3>
${paso(`a`, `Funciones de clase: mcd, egcd, inverso, es_primo (división hasta √n).`)}
${paso(`b`, `El sistema: para cada (a, b, m) calcula la particular r = a⁻¹·b mod m y avanza x de “paso” en “paso” hasta cumplirla. Al final x = 1003.`)}
${paso(`c`, `Doble for sobre la lista de primos: busca i < j, ambos primos, con i·j == n.`)}
${paso(`d`, `φ, verificación de mcd(e, φ), d = inverso, y comprobación e·d mod φ = 1.`)}
${paso(`e`, `Descifrar cada número con pow(c, d, n) y convertir a letra con el alfabeto (A=0).`)}
<h3>4. Consejo</h3>
<p>En el examen escribe <b>prints con la letra del inciso</b> (a, b, c…) para que el profe vea cada resultado.</p>
`,

/* ------------------------------------------------ 52 */
'Final ej.2 en Python': `
<h3>1. Código de la izquierda (Final ej.2), bloque por bloque</h3>
${paso(`a`, `<b>Exponentes válidos:</b> recorre e de 2 a φ−1 y guarda los que tienen mcd(e, φ) == 1. <code>len(validos)</code> → 31.`)}
${paso(`b`, `<b>e = d:</b> para cada válido calcula d = inverso(e, φ) e imprime e, d y e·d % φ (debe dar 1, es la comprobación). Si e == d lo guarda → 15.`)}
${paso(`c`, `<b>Choques:</b> para cada e NO válido, cifra las 26 letras (m de 0 a 25) con pow(m, e, n). <code>set()</code> elimina repetidos: si la lista tiene más elementos que el set, hubo letras con el mismo cifrado.`)}
${paso(`d`, `<b>Menor válido > 50:</b> recorre la lista de válidos y corta con break en el primero mayor que 50 (53). Cifra “CLAVE” con alfabeto.index(letra) (A=0) y descifra para comprobar.`)}
<h3>2. Código de la derecha (Final ej.1)</h3>
${paso(1, `a = c^(d mod 12) mod 13 y b = c^(d mod 16) mod 17: el exponente reducido por Fermat.`)}
${paso(2, `TCR “a lo bruto”: x empieza en a (ya cumple x ≡ a mod 13) y le suma 13 hasta que también cumple x ≡ b (mod 17). Como 13 y 17 son coprimos, lo encuentra antes de 221.`)}
${paso(3, `alfabeto[x] → letra.`)}
<h3>3. ¿Por qué el while funciona? (con números)</h3>
<p>Para 215: a = 11, b = 7. x = 11 → 11 mod 17 = 11 ≠ 7; x = 24 → 24 mod 17 = 7 ✔ → x = 24 = Y.</p>
<h3>4. Errores típicos al escribir este código</h3>
<ul><li>Usar <code>range(1, phi)</code> e incluir e = 1 (el enunciado pide 1 &lt; e).</li><li>Olvidar que <code>alfabeto.index</code> da A = 0.</li><li>Calcular el inverso módulo n en vez de φ.</li></ul>
`,

/* ------------------------------------------------ 53 */
'Práctica infinita': `
<h3>1. ¿Cómo funciona?</h3>
${paso(1, `Elige el tipo de ejercicio en la lista (inverso, potencia, congruencia, sistema, RSA, mcd, XOR, César).`)}
${paso(2, `Aprieta <b>Nuevo ejercicio</b>: se generan números al azar (cada vez distintos).`)}
${paso(3, `Resuélvelo <b>en papel</b>, con todo el proceso como en el examen.`)}
${paso(4, `Escribe tu respuesta y aprieta <b>Comprobar</b>.`)}
${paso(5, `Si fallaste, abre <b>Ver solución</b> y compara paso por paso: ¿en qué paso te separaste?`)}
<h3>2. Plan de entrenamiento (≈ 1 hora)</h3>
<table><tr><th>Tipo</th><th>Cantidad</th><th>Por qué</th></tr>
<tr><td>Inverso modular</td><td>4</td><td>Está en todas las preguntas del Tema 3</td></tr>
<tr><td>Potencia con Euler</td><td>3</td><td>Pregunta directa del 2do Parcial</td></tr>
<tr><td>Sistema (TCR)</td><td>3</td><td>2do Parcial y Final</td></tr>
<tr><td>RSA: hallar d</td><td>3</td><td>Final completo</td></tr>
<tr><td>XOR / César</td><td>2</td><td>Por si toman Tema 1–2</td></tr></table>
<h3>3. Cómo revisar un error</h3>
<ul><li>¿El mcd era 1? (si no, no hay inverso).</li><li>¿Te faltó sumar el módulo a un negativo?</li><li>¿Redujiste el exponente módulo φ y no módulo n?</li><li>¿Comprobaste el resultado al final?</li></ul>
`,

/* ------------------------------------------------ 54 */
'Hoja de fórmulas y consejos finales': `
<h3>1. Cómo leer cada fórmula (en palabras)</h3>
${paso(`César`, `“Corre cada letra k lugares en el círculo del abecedario.”`)}
${paso(`Afín`, `“Multiplica por a y corre b; para volver, resta b y multiplica por el inverso de a. a tiene que ser coprimo con n.”`)}
${paso(`Vigenère`, `“César distinto para cada letra según la letra de la clave.”`)}
${paso(`IC`, `“Probabilidad de sacar dos letras iguales: ~0,0775 español, ~0,038 azar.”`)}
${paso(`Euclides`, `“El MCD no cambia si reemplazo el grande por el resto.”`)}
${paso(`Inverso`, `“El número que multiplicado por a da 1 en el reloj; sale de a·x + m·y = 1.”`)}
${paso(`ax ≡ b`, `“Tiene solución si el mcd divide a b, y hay tantas como el mcd.”`)}
${paso(`TCR`, `“Con módulos coprimos, los restos determinan un único número módulo el producto.”`)}
${paso(`φ`, `“Cuántos coprimos hay; para pq es (p−1)(q−1).”`)}
${paso(`Euler/Fermat`, `“Los exponentes se reducen módulo φ.”`)}
${paso(`RSA`, `“n = pq; e coprimo con φ; d inverso de e mod φ; cifrar elevando a e, descifrar elevando a d.”`)}
${paso(`Miller-Rabin`, `“Si en la cadena de cuadrados llego a 1 sin pasar por −1, es compuesto.”`)}
${paso(`n(n−1)/2`, `“Llaves simétricas para que cada pareja tenga la suya.”`)}
${paso(`PKCS#7`, `“Faltan N bytes → agrego N bytes de valor N; si está justo, un bloque entero.”`)}
${paso(`XOR`, `“Lo mismo dos veces se borra: A⊕A = 0.”`)}
<h3>2. La noche antes</h3>
<ul><li>Haz una vez a mano: un inverso, un sistema de 3 ecuaciones y un RSA completo.</li><li>Duerme: la memoria se consolida durmiendo.</li></ul>
<h3>3. En el examen</h3>
<ol><li>Lee todo el examen primero y empieza por lo que mejor sabes.</li><li>Escribe todos los pasos (dan puntos aunque el resultado final falle).</li><li>Comprueba cada inverso y cada solución.</li><li>Si un mensaje descifrado sale basura, revisa: A=0, alfabeto 26/27, d módulo φ, e correcto (posición).</li></ol>
${clave(`Si dominas <b>inverso + TCR + RSA</b>, tienes la mayor parte del examen. ¡Tú puedes! 💪`)}
`

});
