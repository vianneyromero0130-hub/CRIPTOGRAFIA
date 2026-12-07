/* =========================================================
   notas2.js — Notas largas: Tema 3 (teoría de números)
   Usa paso(), cuento(), ojo(), clave(), preg() de notas1.js
   ========================================================= */
'use strict';
Object.assign(window.NOTAS, {

/* ------------------------------------------------ 23 */
'El módulo: el reloj': `
<h3>1. ¿Qué significa “mod”?</h3>
<p><b>a mod n</b> = lo que <b>sobra</b> al repartir a en grupos de n. También se llama <b>resto</b> o <b>residuo</b>.</p>
${cuento(`Tienes 17 caramelos y 6 amigos. Le das 1 a cada uno: usaste 6. Otra vuelta: usaste 12. ¿Otra vuelta? Necesitarías 18 y solo tienes 17 → paras. Te sobran 17 − 12 = <b>5</b>. Entonces 17 mod 6 = 5.`)}
<h3>2. Cómo calcularlo siempre (receta)</h3>
${paso(1, `Divide a entre n y quédate con la parte entera (sin decimales): 17 / 6 = 2,83 → <b>2</b> (eso es <code>17 // 6</code> en Python).`)}
${paso(2, `Multiplica: 2 · 6 = 12.`)}
${paso(3, `Resta: 17 − 12 = <b>5</b>. Ese es el resto. Se escribe <b>17 = 2·6 + 5</b>.`)}
<p>El resto siempre está entre <b>0 y n − 1</b>. Con mod 6 los restos posibles son 0, 1, 2, 3, 4, 5. Nunca 6 (porque con 6 alcanzaría para otra vuelta).</p>
<h3>3. ¿Y con números negativos?</h3>
<p>−4 mod 6: en el reloj de 6 retrocedes 4 desde el 0: 0 → 5 → 4 → 3 → <b>2</b>. Regla rápida: <b>si sale negativo, súmale n</b> hasta que quede entre 0 y n−1: −4 + 6 = 2. Python ya lo hace: <code>-4 % 6</code> → 2.</p>
${ojo(`En el examen, cuando en Euclides extendido te sale un inverso negativo (−5), siempre súmale el módulo (−5 + 23 = 18). ¡No dejes la respuesta negativa!`)}
<h3>4. ¿Para qué sirve en criptografía?</h3>
<ul><li><b>mod 26:</b> para que después de Z venga A (César, Vigenère).</li><li><b>mod 256:</b> para que un byte no pase de 255.</li><li><b>mod n gigante:</b> en RSA, para que los números no crezcan infinitamente y para que haya una operación difícil de deshacer.</li></ul>
<h3>5. Congruencia: “caen en el mismo lugar del reloj”</h3>
<p><b>a ≡ b (mod n)</b> se lee “a es congruente con b módulo n” y significa que a y b dejan el <b>mismo resto</b> al dividir entre n. Equivale a: n divide a (a − b).</p>
<p>Ej.: 17 ≡ 5 (mod 6) porque los dos dejan resto 5, o porque 17 − 5 = 12 es múltiplo de 6. También 17 ≡ 11 ≡ 23 ≡ −1 (mod 6).</p>
<p><b>Clase residual [5]:</b> todos los números que caen en el 5 del reloj de 6: …, −7, −1, 5, 11, 17, 23, … (van de 6 en 6).</p>
<h3>6. Propiedades que te salvan en cuentas grandes</h3>
<p>Puedes <b>reducir antes de operar</b>: (a + b) mod n = ((a mod n) + (b mod n)) mod n, y lo mismo con la multiplicación.</p>
<p>Ej.: (77 · 25) mod 13 → 77 mod 13 = 12 y 25 mod 13 = 12 → 12 · 12 = 144 → 144 mod 13 = 1. Truco extra: 12 ≡ −1 (mod 13), así que (−1)(−1) = 1. ¡Mucho más fácil que multiplicar 77·25!</p>
<h3>7. Autoevaluación</h3>
${preg(`¿Cuánto es 100 mod 7?`, `100 = 14·7 + 2 → 2.`)}
${preg(`¿Es cierto que 38 ≡ 3 (mod 5)?`, `38 − 3 = 35 = 7·5 → sí.`)}
${preg(`−15 mod 23 = ?`, `−15 + 23 = 8.`)}
`,

/* ------------------------------------------------ 24 */
'Divisibilidad, primos y factorizar': `
<h3>1. “a divide a b” (a | b)</h3>
<p>Significa que b se reparte en grupos de a <b>sin que sobre nada</b>: b mod a = 0. Ej.: 3 | 12 (12 = 3·4), pero 5 ∤ 12 (sobran 2).</p>
<h3>2. Los ejercicios de clase, explicados</h3>
${paso(1, `<b>¿Cuántos números de 1 a 500 son divisibles entre 7?</b> Los múltiplos son 7, 14, 21, … 7·k ≤ 500 → k ≤ 500/7 = 71,4 → <b>71</b>. (Regla: parte entera de 500/7.)`)}
${paso(2, `<b>¿Divisibles entre 4 y 6 a la vez?</b> No es entre 24: un número divisible entre 4 y 6 es divisible entre su <b>mínimo común múltiplo</b> mcm(4, 6) = 12. 500/12 = 41,6 → <b>41</b>.`)}
${paso(3, `<b>n = 221 = p·q.</b> Pruebo dividir entre primos: 2 no, 3 no (2+2+1=5), 5 no, 7 no (7·31=217), 11 no (11·20=220), 13 sí → 221 = <b>13 · 17</b>. Solo hace falta probar hasta √221 ≈ 14,8.`)}
<h3>3. ¿Qué es un número primo?</h3>
<p>Un número mayor que 1 que solo se divide entre 1 y él mismo: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29… El 1 <b>no</b> es primo. El 2 es el único primo par.</p>
${cuento(`Los primos son como los ladrillos de LEGO básicos: todos los demás números se construyen multiplicándolos. 240 = 2·2·2·2·3·5 = 2⁴·3·5. Y esa forma de armarlo es <b>única</b> (Teorema Fundamental de la Aritmética).`)}
<h3>4. ¿Por qué solo probar hasta √n?</h3>
<p>Si n = a·b y los dos fueran mayores que √n, su producto sería mayor que n. Entonces al menos uno de los factores es ≤ √n. Si ninguno hasta √n divide, n es primo. Para 221 basta probar hasta 14.</p>
<h3>5. El “candado matemático” de RSA</h3>
${paso(1, `<b>Fácil:</b> multiplicar 13 · 17 = 221. Una computadora multiplica dos números de 300 cifras en un instante.`)}
${paso(2, `<b>Difícil:</b> dado 221, encontrar 13 y 17. Con números chicos se prueba; con un n de 600 cifras, los mejores algoritmos tardarían miles de años.`)}
${paso(3, `RSA publica n (todos lo ven) pero solo el dueño sabe p y q. Con p y q se calcula la clave privada; sin ellos, no.`)}
<h3>6. Primos compartidos (el ejercicio 143, 187, 221)</h3>
<p>143 = 11·13, 187 = 11·17, 221 = 13·17. Factorizar cada uno es difícil (con números grandes), pero el <b>MCD</b> entre dos de ellos es facilísimo y revela el primo común: mcd(143, 187) = 11. Si dos claves RSA comparten un primo, ¡las dos están rotas!</p>
<h3>7. Autoevaluación</h3>
${preg(`¿Es primo 91?`, `No: 91 = 7·13. (Truco: parece primo, pero hay que probar hasta √91 ≈ 9,5.)`)}
${preg(`Factoriza 360.`, `360 = 2³·3²·5.`)}
`,

/* ------------------------------------------------ 25 */
'MCD y algoritmo de Euclides': `
<h3>1. ¿Qué es el MCD?</h3>
<p>El <b>Máximo Común Divisor</b> de a y b es el número más grande que divide a los dos. mcd(12, 18) = 6.</p>
<p>Si mcd(a, b) = <b>1</b>, se dice que a y b son <b>coprimos</b> (o “primos entre sí”): no comparten ningún factor. Ej.: 8 y 15 son coprimos (8 = 2³, 15 = 3·5) aunque ninguno es primo.</p>
${clave(`“Coprimo” es la palabra más importante del Tema 3: el inverso existe solo si hay coprimos; e en RSA debe ser coprimo con φ; el TCR necesita módulos coprimos; el afín necesita a coprimo con 26.`)}
<h3>2. El algoritmo de Euclides (la escalera)</h3>
<p><b>Idea:</b> mcd(a, b) = mcd(b, a mod b). El MCD no cambia si cambias el número grande por el resto de dividirlo entre el chico.</p>
${paso(1, `Ejemplo mcd(240, 72). Divide: 240 = <b>3</b>·72 + <b>24</b>.`)}
${paso(2, `Ahora con (72, 24): 72 = 3·24 + <b>0</b>.`)}
${paso(3, `El resto llegó a 0 → el MCD es el <b>último resto que no fue cero</b>: <b>24</b>.`)}
<p>Otro: mcd(1071, 462): 1071 = 2·462 + 147 → 462 = 3·147 + 21 → 147 = 7·21 + 0 → mcd = <b>21</b>.</p>
<h3>3. ¿Por qué funciona?</h3>
<p>Si un número d divide a a y a b, también divide a a − b, a − 2b, … y a a − q·b = r (el resto). Y al revés. Entonces (a, b) y (b, r) tienen exactamente los mismos divisores comunes → el mismo MCD. Y como los números se achican en cada paso, al final llegas a 0.</p>
<h3>4. ¿Por qué no factorizar los dos números?</h3>
<p>Para 240 y 72 factorizar es fácil, pero para números de 300 cifras es imposible. Euclides solo hace divisiones y termina en muy pocos pasos (como mucho unas 5 veces la cantidad de cifras). <b>Tarea 4:</b> mcd(6765, 4181) = 1 en <b>18 divisiones</b>: son números de Fibonacci consecutivos, el peor caso posible (cada cociente es 1).</p>
<h3>5. El código del profe línea por línea</h3>
<pre>def algoritmo_euclides(a, b):
    while b != 0:    # mientras el resto no sea 0
        r = a % b    # resto de dividir
        a = b        # el chico pasa a ser el grande
        b = r        # el resto pasa a ser el chico
    return a         # el último no cero</pre>
<h3>6. Autoevaluación</h3>
${preg(`mcd(84, 36) con Euclides.`, `84 = 2·36 + 12; 36 = 3·12 + 0 → 12.`)}
${preg(`¿Son coprimos 35 y 64?`, `64 = 1·35 + 29; 35 = 1·29 + 6; 29 = 4·6 + 5; 6 = 1·5 + 1; 5 = 5·1 + 0 → mcd = 1 → sí.`)}
`,

/* ------------------------------------------------ 26 */
'El inverso modular: ¿qué es?': `
<h3>1. El problema: en el reloj no se puede dividir</h3>
<p>Con números normales, para deshacer “× 5” divides entre 5 (o multiplicas por 1/5), porque 5 · 1/5 = 1. En el reloj (mod) solo existen enteros de 0 a n−1: 1/5 no existe. Entonces buscamos <b>un entero que haga el trabajo de 1/5</b>: uno que multiplicado por 5 dé 1 en el reloj.</p>
<p class="mono">a · a⁻¹ ≡ 1 (mod m)</p>
<h3>2. Encontrarlo “a lo bruto” (tabla, como en el 🕹️)</h3>
<p>Ejemplo: inverso de 3 mod 7. Multiplico 3 por cada número y miro el resto:</p>
<table><tr><th>x</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr><tr><th>3x</th><td>3</td><td>6</td><td>9</td><td>12</td><td>15</td><td>18</td></tr><tr><th>3x mod 7</th><td>3</td><td>6</td><td>2</td><td>5</td><td class="hl"><b>1</b></td><td>4</td></tr></table>
<p>Con x = 5 da 1 → <b>3⁻¹ ≡ 5 (mod 7)</b>. Compruebo: 3·5 = 15 = 2·7 + 1 ✔.</p>
<p>El del 2do Parcial: <b>9⁻¹ mod 25 = 14</b> porque 9·14 = 126 = 5·25 + 1.</p>
<h3>3. ¿Cuándo NO existe?</h3>
<p>Cuando a y m <b>comparten un factor</b> (mcd ≠ 1). Ej.: 6 mod 9: 6·1=6, 6·2=12→3, 6·3=18→0, 6·4=24→6, 6·5=30→3… solo salen 0, 3 y 6, ¡nunca 1!</p>
<p><b>¿Por qué?</b> 6x − 9k siempre es múltiplo de 3 (los dos lo son). Para que 6x ≡ 1 necesitarías 6x − 9k = 1, pero 1 no es múltiplo de 3. Imposible.</p>
${clave(`<b>Regla:</b> a⁻¹ mod m existe ⟺ mcd(a, m) = 1. Si m es primo, todos los a de 1 a m−1 tienen inverso.`)}
<h3>4. ¿Dónde lo vas a usar?</h3>
${paso(1, `<b>Afín:</b> descifrar M = a⁻¹(C − b).`)}
${paso(2, `<b>RSA:</b> la clave privada d = e⁻¹ mod φ(n).`)}
${paso(3, `<b>Congruencias:</b> 3x ≡ 5 (mod 7) → x = 3⁻¹·5.`)}
${paso(4, `<b>TCR:</b> cada término usa Nᵢ⁻¹ mod mᵢ.`)}
<h3>5. ¿Y con números grandes?</h3>
<p>La tabla sirve si m es chico. Para m = 120 o 46620 (RSA del Final) probar todo es lento y para RSA real imposible → se usa <b>Euclides extendido</b> (siguiente diapositiva).</p>
<h3>6. Autoevaluación</h3>
${preg(`Inverso de 2 mod 9.`, `2·5 = 10 ≡ 1 → 5.`)}
${preg(`¿Existe el inverso de 4 mod 10?`, `No: mcd(4, 10) = 2.`)}
`,

/* ------------------------------------------------ 27 */
'Euclides extendido (proceso manual)': `
<h3>1. ¿Qué hace?</h3>
<p>Además del MCD, encuentra dos números x, y tales que <b>a·x + m·y = 1</b> (identidad de Bézout). Ese x es el inverso de a.</p>
<p><b>¿Por qué?</b> En el reloj de m, m·y vale 0 (son vueltas completas). Entonces a·x + 0 ≡ 1 → a·x ≡ 1 → x = a⁻¹.</p>
<h3>2. Receta completa con 53⁻¹ mod 120 (el d del Final, p = 11, q = 13)</h3>
<h4>Bajada (Euclides normal): siempre “grande = cociente·chico + resto”</h4>
<p class="mono">120 = 2·53 + 14<br>53 = 3·14 + 11<br>14 = 1·11 + 3<br>11 = 3·3 + 2<br>3 = 1·2 + 1 ← llegué a 1 (mcd = 1, existe inverso)</p>
<h4>Subida: despejo el 1 y voy reemplazando restos de abajo hacia arriba</h4>
${paso(1, `Despejo el 1 de la última: <b>1 = 3 − 1·2</b>.`)}
${paso(2, `El 2 sale de “11 = 3·3 + 2” → 2 = 11 − 3·3. Reemplazo: 1 = 3 − (11 − 3·3) = <b>4·3 − 1·11</b>.`)}
${paso(3, `El 3 sale de “14 = 1·11 + 3” → 3 = 14 − 11. Reemplazo: 1 = 4·(14 − 11) − 11 = <b>4·14 − 5·11</b>.`)}
${paso(4, `El 11 sale de “53 = 3·14 + 11” → 11 = 53 − 3·14. Reemplazo: 1 = 4·14 − 5·(53 − 3·14) = <b>19·14 − 5·53</b>.`)}
${paso(5, `El 14 sale de “120 = 2·53 + 14” → 14 = 120 − 2·53. Reemplazo: 1 = 19·(120 − 2·53) − 5·53 = <b>19·120 − 43·53</b>.`)}
${paso(6, `El número pegado al 53 es <b>−43</b>. Es negativo → sumo 120: −43 + 120 = <b>77</b>.`)}
${paso(7, `<b>Compruebo:</b> 53 · 77 = 4081 = 34·120 + 1 ✔. → <b>d = 77</b>.`)}
<h3>3. Trucos para no equivocarte</h3>
<ul><li>Al subir, <b>no multipliques los números</b>: trata los restos (14, 11, 3, 2) como “nombres”. Solo agrupa cuántos de cada uno tienes.</li>
<li>Al final solo deben quedar <b>los dos números originales</b> (120 y 53).</li>
<li>El signo del resultado alterna; si sale negativo, suma el módulo.</li>
<li><b>Siempre comprueba</b> a·x mod m = 1. Si no da 1, hay un error de signo.</li></ul>
<h3>4. Ejemplo corto de la diapositiva (9⁻¹ mod 23)</h3>
<p class="mono">23 = 2·9 + 5 · 9 = 1·5 + 4 · 5 = 1·4 + 1</p>
<p>1 = 5 − 4 = 5 − (9 − 5) = 2·5 − 9 = 2·(23 − 2·9) − 9 = 2·23 − 5·9 → x = −5 → <b>18</b>. (9·18 = 162 = 7·23 + 1 ✔)</p>
<h3>5. Alternativa rápida para m primo (Fermat)</h3>
<p>Si m es primo: a⁻¹ ≡ a<sup>m−2</sup> (mod m). En Python moderno: <code>pow(a, -1, m)</code>. Pero en el examen piden el “proceso manual” → Euclides extendido.</p>
<h3>6. Autoevaluación</h3>
${preg(`Calcula 7⁻¹ mod 26 con Euclides extendido.`, `26 = 3·7 + 5; 7 = 1·5 + 2; 5 = 2·2 + 1. Subida: 1 = 5 − 2·2 = 5 − 2(7 − 5) = 3·5 − 2·7 = 3(26 − 3·7) − 2·7 = 3·26 − 11·7 → −11 + 26 = <b>15</b>. (7·15 = 105 = 4·26 + 1 ✔)`)}
`,

/* ------------------------------------------------ 28 */
'Resolver ax ≡ b (mod m)': `
<h3>1. ¿Qué es una congruencia lineal?</h3>
<p>Una “ecuación” en el reloj: <b>a·x ≡ b (mod m)</b>. Buscas los x (entre 0 y m−1) que hacen que a·x deje resto b al dividir entre m.</p>
<h3>2. Caso normal: mcd(a, m) = 1 → una sola solución</h3>
${paso(1, `Ej.: 3x ≡ 5 (mod 7). ¿mcd(3, 7) = 1? Sí.`)}
${paso(2, `Busco 3⁻¹ mod 7 = 5 (porque 3·5 = 15 ≡ 1).`)}
${paso(3, `Multiplico ambos lados por 5: 5·3x ≡ 5·5 → 15x ≡ 25 → como 15 ≡ 1: x ≡ 25 ≡ <b>4 (mod 7)</b>.`)}
${paso(4, `Compruebo: 3·4 = 12 = 7 + 5 ✔.`)}
<p>Solución general: x = 4 + 7k (…, −3, 4, 11, 18, …).</p>
<h3>3. Caso mcd = g y g divide a b → g soluciones</h3>
${paso(1, `Ej.: 4x ≡ 6 (mod 10). mcd(4, 10) = 2, y 2 divide a 6 ✔.`)}
${paso(2, `Divido TODO entre 2: 2x ≡ 3 (mod 5).`)}
${paso(3, `2⁻¹ mod 5 = 3 → x ≡ 9 ≡ 4 (mod 5).`)}
${paso(4, `Vuelvo al módulo 10: las soluciones son 4 y 4+5 = 9. (Comprobación: 16 ≡ 6 y 36 ≡ 6 mod 10 ✔.)`)}
<h3>4. Caso sin solución</h3>
<p>Si g no divide a b. Ej.: 6x ≡ 5 (mod 9): mcd = 3 y 3 no divide a 5. ¿Por qué no hay? 6x siempre es múltiplo de 3 y al restarle múltiplos de 9 sigue siendo múltiplo de 3; nunca puede dejar resto 5.</p>
<h3>5. El truco del profe (sin calcular el inverso)</h3>
<p>7x ≡ 5 (mod 11). Busco un número que multiplicado por 7 quede cerca de un múltiplo de 11: 7·3 = 21 = 22 − 1. Multiplico por 3: 21x ≡ 15 → (22 − 1)x ≡ 15 → como 22 ≡ 0: −x ≡ 15 ≡ 4 → x ≡ −4 ≡ <b>7</b>. (7·7 = 49 = 44 + 5 ✔)</p>
<h3>6. ¿Para qué sirve?</h3>
<p>Es el primer paso de los sistemas de congruencias (TCR): cada ecuación del sistema se resuelve sola con esta receta para obtener su <b>solución particular</b>.</p>
<h3>7. Autoevaluación</h3>
${preg(`Resuelve 5x ≡ 2 (mod 9).`, `5⁻¹ mod 9 = 2 (10 ≡ 1) → x ≡ 4. (Es la primera ecuación del Final.)`)}
${preg(`¿Tiene solución 4x ≡ 3 (mod 8)?`, `No: mcd(4, 8) = 4 no divide a 3.`)}
`,

/* ------------------------------------------------ 29 */
'Sistemas y Teorema Chino del Resto': `
<h3>1. El acertijo</h3>
${cuento(`Tengo caramelos. Si los reparto de a 3, sobran 2. De a 5, sobran 3. De a 7, sobran 2. ¿Cuántos tengo? → x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7). Respuesta: <b>23</b>. (23 = 7·3 + 2 = 4·5 + 3 = 3·7 + 2 ✔)`)}
<h3>2. ¿Qué dice el Teorema Chino del Resto (TCR)?</h3>
<p>Si los módulos m₁, m₂, … son <b>coprimos entre sí</b> (de a pares), el sistema tiene <b>una única solución</b> entre 0 y N − 1, donde <b>N = m₁·m₂·…</b>. Todas las demás son esa más múltiplos de N.</p>
<p><b>¿Por qué coprimos?</b> Si dos módulos comparten un factor, las ecuaciones pueden contradecirse (x ≡ 1 mod 4 y x ≡ 2 mod 6: una dice impar, la otra par → imposible).</p>
<h3>3. Método de sustitución (el del examen, paso a paso con el 2do Parcial)</h3>
<p>Sistema: 3x ≡ 5 (mod 7), 2x ≡ 6 (mod 11), 4x ≡ 6 (mod 13).</p>
${paso(1, `<b>Soluciones particulares</b> (cada una sola): 3⁻¹ mod 7 = 5 → x ≡ 25 ≡ <b>4</b> (7). 2⁻¹ mod 11 = 6 → x ≡ 36 ≡ <b>3</b> (11). 4⁻¹ mod 13 = 10 → x ≡ 60 ≡ <b>8</b> (13).`)}
${paso(2, `<b>¿Coprimos?</b> 7, 11, 13 son primos distintos → sí. N = 7·11·13 = <b>1001</b>.`)}
${paso(3, `Escribo la primera como igualdad: <b>x = 7a + 4</b> (todos los números que dejan resto 4 al dividir entre 7).`)}
${paso(4, `La meto en la segunda: 7a + 4 ≡ 3 (mod 11) → 7a ≡ −1 ≡ 10 → 7⁻¹ mod 11 = 8 → a ≡ 80 ≡ 3 (mod 11) → <b>a = 11b + 3</b>.`)}
${paso(5, `Reemplazo: x = 7(11b + 3) + 4 = <b>77b + 25</b>.`)}
${paso(6, `La meto en la tercera: 77b + 25 ≡ 8 (mod 13). 77 mod 13 = 12 ≡ −1 y 25 mod 13 = 12 ≡ −1 → −b − 1 ≡ 8 → −b ≡ 9 → b ≡ −9 ≡ 4 → <b>b = 13c + 4</b>.`)}
${paso(7, `Reemplazo: x = 77(13c + 4) + 25 = 1001c + 308 + 25 = <b>1001c + 333</b>.`)}
${paso(8, `<b>x ≡ 333 (mod 1001)</b>. Comprobación: 3·333 = 999 = 142·7 + 5 ✔; 2·333 = 666 = 60·11 + 6 ✔; 4·333 = 1332 = 102·13 + 6 ✔.`)}
<h3>4. Método de la fórmula (alternativa)</h3>
<p class="mono">x = Σ rᵢ · Nᵢ · (Nᵢ⁻¹ mod mᵢ) mod N, con Nᵢ = N / mᵢ</p>
<p>Con los caramelos: N = 105. N₁ = 35 (35 ≡ 2 mod 3, inverso 2), N₂ = 21 (≡ 1 mod 5, inverso 1), N₃ = 15 (≡ 1 mod 7, inverso 1). x = 2·35·2 + 3·21·1 + 2·15·1 = 140 + 63 + 30 = 233 ≡ 233 − 210 = <b>23</b> ✔.</p>
<p><b>¿Por qué funciona?</b> Cada término es 0 en los otros módulos (porque Nᵢ los contiene) y vale rᵢ en el suyo (porque Nᵢ·Nᵢ⁻¹ ≡ 1). Sumarlos da un número que cumple todas a la vez.</p>
<h3>5. El Final: el sistema era el exponente e</h3>
<p>{5x≡2 (9), 7x≡3 (11), 8x≡3 (13)} → particulares 4, 2, 2 → x = 9a + 4 → 9a + 4 ≡ 2 (11) → 9a ≡ 9 → a ≡ 1 → x = 99b + 13 → 99b + 13 ≡ 2 (13) → 8b ≡ 2 → b ≡ 10 → x = 99·10 + 13 = <b>1003</b> (mod 1287).</p>
<h3>6. Autoevaluación</h3>
${preg(`Resuelve x ≡ 1 (mod 3), x ≡ 2 (mod 5).`, `x = 3a + 1 → 3a + 1 ≡ 2 (5) → 3a ≡ 1 → a ≡ 2 → x = 3·2 + 1 = 7 (mod 15).`)}
`,

/* ------------------------------------------------ 30 */
'Cifrado con sistema de congruencias': `
<h3>1. ¿Qué inventó el profe?</h3>
<p>Un cifrado donde la <b>clave K</b> es la solución de un sistema de congruencias y N es el producto de los módulos.</p>
<p class="mono">Cifrar: C = (M + K) mod N</p>
<p>Es como un César, pero con un “reloj” de tamaño N y un corrimiento K.</p>
<h3>2. Ejemplo de clase completo</h3>
${paso(1, `Sistema: 7x ≡ 5 (mod 11) y 4x ≡ 3 (mod 9). Particulares: 7⁻¹ mod 11 = 8 → x ≡ 40 ≡ <b>7</b> (11); 4⁻¹ mod 9 = 7 → x ≡ 21 ≡ <b>3</b> (9). TCR → <b>K = 84</b>, N = 99.`)}
${paso(2, `Cifrar U (A=0 → U=20): C = (20 + 84) mod 99 = 104 − 99 = <b>5</b>.`)}
<h3>3. Cómo descifra el profe (con las soluciones particulares)</h3>
${paso(1, `Resto cada solución particular en su módulo: (5 − 7) mod 11 = −2 + 11 = <b>9</b>; (5 − 3) mod 9 = <b>2</b>.`)}
${paso(2, `Resuelvo el sistema M ≡ 9 (mod 11), M ≡ 2 (mod 9) con TCR: M = 11a + 9 → 11a + 9 ≡ 2 (9) → 2a ≡ 2 → a ≡ 1 → M = 20.`)}
${paso(3, `20 = <b>U</b> ✔.`)}
<h3>4. ¿Por qué funciona? (explicado simple)</h3>
<p>C = M + K (en el reloj de N). Como K ≡ xᵢ en cada módulo pequeño, entonces C − xᵢ ≡ M (mod mᵢ). Es decir, restando la solución particular obtengo “cuánto vale M en el reloj chico”. Con los valores en todos los relojes chicos, el TCR reconstruye M en el reloj grande.</p>
<p><b>Atajo para comprobar:</b> M = (C − K) mod N directamente: (5 − 84) mod 99 = −79 + 99 = 20 ✔. Mismo resultado.</p>
<h3>5. El 2do Parcial 2b</h3>
<p>K = 333, N = 1001, particulares 4 (mod 7), 3 (mod 11), 8 (mod 13). Primer número: 351.</p>
${paso(1, `(351 − 4) mod 7 = 347 mod 7 = 347 − 343 = <b>4</b>.`)}
${paso(2, `(351 − 3) mod 11 = 348 mod 11 = 348 − 341 = <b>7</b>.`)}
${paso(3, `(351 − 8) mod 13 = 343 mod 13 = 343 − 338 = <b>5</b>.`)}
${paso(4, `M ≡ 4 (7), 7 (11), 5 (13) → TCR → M = 18 (18 = 2·7 + 4 = 11 + 7 = 13 + 5 ✔) → <b>S</b>.`)}
${paso(5, `Haciendo lo mismo con todos → <b>SEGUNDOPARCIALCRIPTO</b>. (Atajo: 351 − 333 = 18 ✔.)`)}
<h3>6. ¿Es seguro?</h3>
<p>No: es un César en un reloj grande, letra por letra. Cada letra da siempre el mismo número → frecuencias. Es un ejercicio para practicar TCR.</p>
<h3>7. Autoevaluación</h3>
${preg(`Con K = 84, N = 99, cifra la letra C.`, `C = 2 → (2 + 84) mod 99 = 86.`)}
`,

/* ------------------------------------------------ 31 */
'Función φ de Euler': `
<h3>1. ¿Qué cuenta φ(n)?</h3>
<p><b>φ(n)</b> (se lee “fi de n”) = cuántos números entre 1 y n son <b>coprimos con n</b> (no comparten ningún factor). Son justo los que tienen inverso en el reloj de n.</p>
<p>Ej.: φ(12): de 1 a 12, ¿cuáles no comparten factor con 12 = 2²·3? → 1, 5, 7, 11 → <b>φ(12) = 4</b>.</p>
<h3>2. Las 3 reglas (para no contar a mano)</h3>
${paso(1, `<b>p primo:</b> φ(p) = p − 1. Todos los números de 1 a p−1 son coprimos con un primo. φ(7) = 6, φ(13) = 12.`)}
${paso(2, `<b>Potencia de primo:</b> φ(pᵏ) = pᵏ − pᵏ⁻¹. De los pᵏ números, los “malos” son los múltiplos de p, que son pᵏ⁻¹. φ(27) = φ(3³) = 27 − 9 = <b>18</b>; φ(8) = 8 − 4 = 4.`)}
${paso(3, `<b>Producto de coprimos:</b> φ(m·n) = φ(m)·φ(n). Por eso en RSA: <b>φ(p·q) = (p − 1)(q − 1)</b>. φ(15) = 2·4 = 8; φ(143) = 10·12 = 120; φ(221) = 12·16 = 192.`)}
<p><b>Fórmula general:</b> factoriza n y aplica: φ(12) = φ(4)·φ(3) = 2·2 = 4 ✔. φ(100) = φ(4)·φ(25) = 2·20 = 40.</p>
<h3>3. ¿Por qué φ(p·q) = (p−1)(q−1)? (con dibujo mental)</h3>
<p>De 1 a 15 (p=3, q=5), los que comparten factor con 15 son: múltiplos de 3 (3, 6, 9, 12, 15 → 5 números = q) y múltiplos de 5 (5, 10, 15 → 3 números = p), el 15 contado dos veces. Malos: 5 + 3 − 1 = 7. Buenos: 15 − 7 = 8 = 2·4 ✔. En general: pq − q − p + 1 = (p−1)(q−1).</p>
<h3>4. ¿Para qué sirve?</h3>
${paso(1, `<b>Teorema de Euler:</b> los exponentes se pueden achicar módulo φ(n) (siguiente diapositiva).`)}
${paso(2, `<b>RSA:</b> e debe ser coprimo con φ(n) y d = e⁻¹ mod φ(n).`)}
${paso(3, `<b>Afín:</b> cuántos valores de a sirven = φ(26) = 12 o φ(27) = 18.`)}
<h3>5. ¿Por qué φ es secreto en RSA?</h3>
<p>Con p y q, φ se calcula en un segundo. Con solo n, calcular φ(n) es tan difícil como factorizar n. Y con φ se calcula d. Por eso p, q y φ se guardan en secreto (o se borran) después de generar las claves.</p>
<h3>6. Autoevaluación</h3>
${preg(`φ(35)?`, `35 = 5·7 → 4·6 = 24.`)}
${preg(`φ(16)?`, `16 = 2⁴ → 16 − 8 = 8.`)}
${preg(`φ(11·13)?`, `10·12 = 120.`)}
`,

/* ------------------------------------------------ 32 */
'Euler y Fermat: potencias gigantes': `
<h3>1. Las potencias en el reloj se repiten</h3>
<p>Mira 3ⁿ mod 7: 3¹=3, 3²=9→2, 3³=6, 3⁴=18→4, 3⁵=12→5, 3⁶=15→<b>1</b>, 3⁷=3, … ¡Cada 6 pasos vuelve a 1 y se repite! Ese 6 es φ(7).</p>
<h3>2. Los teoremas</h3>
<p><b>Euler:</b> si mcd(a, n) = 1 → <b>a<sup>φ(n)</sup> ≡ 1 (mod n)</b>.</p>
<p><b>Fermat</b> (caso especial con n = p primo y p no divide a a): <b>a<sup>p−1</sup> ≡ 1 (mod p)</b>.</p>
${clave(`Consecuencia: <b>el exponente se puede reducir módulo φ(n)</b>. a<sup>k</sup> ≡ a<sup>k mod φ(n)</sup> (mod n). Porque cada bloque de φ(n) en el exponente vale 1.`)}
<h3>3. Receta para aᵏ mod n (2do Parcial: 8²²² mod 15)</h3>
${paso(1, `Factoriza n: 15 = 3·5.`)}
${paso(2, `Calcula φ: φ(15) = 2·4 = 8.`)}
${paso(3, `Verifica mcd(a, n) = 1: mcd(8, 15) = 1 ✔ (si no, Euler no aplica).`)}
${paso(4, `Reduce el exponente: 222 = 27·8 + 6 → 222 mod 8 = 6 → 8²²² ≡ 8⁶.`)}
${paso(5, `Calcula la potencia chica reduciendo en cada paso: 8² = 64 ≡ 4 (64 − 60) → 8⁶ = (8²)³ ≡ 4³ = 64 ≡ <b>4</b>.`)}
<p>Otro: 3¹⁰⁰ mod 7 → φ = 6, 100 mod 6 = 4 → 3⁴ = 81 = 11·7 + 4 → <b>4</b>.</p>
<h3>4. Exponenciación rápida (cuadrados sucesivos)</h3>
<p>Para potencias sin reducir: escribe el exponente en binario y ve elevando al cuadrado. Ej.: 3¹³ mod 7, 13 = 8 + 4 + 1:</p>
<p class="mono">3¹ = 3 · 3² = 9 ≡ 2 · 3⁴ = 2² = 4 · 3⁸ = 4² = 16 ≡ 2<br>3¹³ = 3⁸·3⁴·3¹ = 2·4·3 = 24 ≡ 3</p>
<p>Comprobación con Euler: 13 mod 6 = 1 → 3¹ = 3 ✔. Python hace esto con <code>pow(a, k, n)</code>.</p>
<h3>5. ¿Por qué esto hace funcionar RSA?</h3>
<p>En RSA, e·d ≡ 1 (mod φ), o sea e·d = 1 + k·φ. Al descifrar: (Mᵉ)ᵈ = M<sup>1 + kφ</sup> = M · (M<sup>φ</sup>)ᵏ ≡ M · 1ᵏ = M. ¡Es Euler!</p>
<h3>6. Ejercicios de la Tarea 4</h3>
<p>2¹⁰⁰⁰ mod 1001 = <b>562</b> y 123⁴⁵ mod 77 = <b>43</b> (factoriza 1001 = 7·11·13 y 77 = 7·11, reduce en cada primo con Fermat y junta con TCR, o usa pow).</p>
<h3>7. Autoevaluación</h3>
${preg(`2⁵⁰ mod 7.`, `φ(7) = 6; 50 mod 6 = 2 → 2² = 4.`)}
${preg(`¿Se puede usar Euler para 6¹⁰ mod 9?`, `No: mcd(6, 9) = 3 ≠ 1.`)}
`,

/* ------------------------------------------------ 33 */
'RSA: cómo funciona': `
<h3>1. La historia en una frase</h3>
<p>RSA (Rivest, Shamir y Adleman, 1977) es el “candado abierto” del Tema 1 hecho con matemática: la clave pública (e, n) cierra, la privada (d, n) abre, y sacar d de (e, n) exige factorizar n.</p>
<h3>2. Los 6 pasos con p = 11, q = 13</h3>
${paso(1, `<b>Elegir dos primos secretos</b> p = 11, q = 13. (En la vida real, de ~300 cifras cada uno.)`)}
${paso(2, `<b>n = p·q = 143.</b> Es público. Es el tamaño del “reloj”.`)}
${paso(3, `<b>φ(n) = (p−1)(q−1) = 10·12 = 120.</b> Secreto.`)}
${paso(4, `<b>Elegir e</b> con 1 &lt; e &lt; 120 y mcd(e, 120) = 1. Ej. e = 53 (120 = 2·53 + 14; 53 = 3·14 + 11 … mcd = 1 ✔). Público.`)}
${paso(5, `<b>d = e⁻¹ mod φ</b> con Euclides extendido → d = 77 (53·77 = 4081 = 34·120 + 1). Secreto.`)}
${paso(6, `<b>Cifrar:</b> C = Mᵉ mod n. <b>Descifrar:</b> M = Cᵈ mod n. Ej.: C (letra) = 2 → 2⁵³ mod 143 = 19 → 19⁷⁷ mod 143 = 2 ✔.`)}
<table><tr><th>Público 🔓</th><th>Secreto 🔑</th></tr><tr><td>n, e</td><td>p, q, φ(n), d</td></tr></table>
<h3>3. ¿Por qué funciona? (paso a paso)</h3>
${paso(1, `e·d ≡ 1 (mod φ) significa e·d = 1 + k·φ para algún k (53·77 = 1 + 34·120).`)}
${paso(2, `Cᵈ = (Mᵉ)ᵈ = M<sup>e·d</sup> = M<sup>1 + kφ</sup> = M · (M<sup>φ</sup>)ᵏ.`)}
${paso(3, `Por Euler, M<sup>φ</sup> ≡ 1 → M · 1ᵏ = M. ✔`)}
<h3>4. ¿Por qué e debe ser coprimo con φ?</h3>
<p>Porque si no, no existe e⁻¹ → no hay d → no se puede descifrar. Y además la función “elevar a la e” manda varias M al mismo C (choques). Lo ves en la diapositiva “e no válido”.</p>
<h3>5. ¿Cuándo se rompe RSA?</h3>
${paso(1, `<b>n chico:</b> se factoriza (143 = 11·13 al instante) → se calcula φ → d.`)}
${paso(2, `<b>Primo compartido:</b> si dos claves N1, N2 usan el mismo p, mcd(N1, N2) = p al instante. Tarea 4: mcd(100160063, 100440259) = 10007 → ambas rotas.`)}
${paso(3, `<b>Letra por letra:</b> la misma letra siempre da el mismo número → frecuencias. Por eso en la vida real se cifra un número grande con relleno aleatorio (OAEP).`)}
${paso(4, `<b>Computadora cuántica:</b> el algoritmo de Shor factorizaría rápido. Por eso existe la criptografía post-cuántica.`)}
<h3>6. Tamaños reales</h3>
<p>RSA-2048 (n de 2048 bits ≈ 617 cifras) ≈ 112 bits de seguridad. Se recomienda ≥ 2048, mejor 3072.</p>
<h3>7. Autoevaluación</h3>
${preg(`p = 5, q = 11, e = 3. ¿Es válido e? ¿Cuánto vale d?`, `φ = 4·10 = 40; mcd(3, 40) = 1 ✔; 3·27 = 81 = 2·40 + 1 → d = 27.`)}
${preg(`¿Qué partes de la clave publicas?`, `Solo e y n.`)}
`,

/* ------------------------------------------------ 34 */
'Laboratorio RSA': `
<h3>1. ¿Qué hace el laboratorio?</h3>
<p>Repite los 6 pasos de RSA con los números que pongas, mostrando cada cálculo. Úsalo para <b>comprobar tus cuentas a mano</b>.</p>
${paso(1, `<b>Botones de ejemplo:</b> cargan los datos de tus exámenes (Final ej.1, ej.2, ej.3 y Tarea 4).`)}
${paso(2, `<b>p, q, e:</b> pon tus primos y tu exponente. Si e no es válido te lo dice.`)}
${paso(3, `<b>“posición”:</b> si el enunciado dice “usa el exponente número 100 que cumple las condiciones”, pon 100 ahí: cuenta los e válidos desde 2 hacia arriba.`)}
${paso(4, `<b>Ver Euclides extendido:</b> despliega el cálculo manual de d.`)}
${paso(5, `<b>Cifrar / Descifrar:</b> escribe una palabra (A=0) o una lista de números.`)}
<h3>2. Final, pregunta 2, explicada parte por parte</h3>
${paso(`a`, `<b>Exponentes válidos:</b> 1 &lt; e &lt; 120 y mcd(e, 120) = 1. Como 120 = 2³·3·5, e no puede ser múltiplo de 2, 3 ni 5. Hay φ(120) = 32 números coprimos con 120 entre 1 y 119; quitando el 1 quedan <b>31</b>: 7, 11, 13, 17, 19, 23, 29, 31, 37, …, 119.`)}
${paso(`b`, `<b>¿Cuándo e = d?</b> Cuando e·e ≡ 1 (mod 120), o sea e² mod 120 = 1. Ej.: 11² = 121 = 120 + 1 ✔; 19² = 361 = 3·120 + 1 ✔. Son 15: 11, 19, 29, 31, 41, 49, 59, 61, 71, 79, 89, 91, 101, 109, 119. (Son claves malas: la privada es igual a la pública.)`)}
${paso(`c`, `<b>No válidos:</b> los otros 87 (de 2 a 119 hay 118 números; 118 − 31 = 87). Para cada uno, cifra las 26 letras y busca repetidos. Todos tienen al menos un choque.`)}
${paso(`d`, `<b>Menor válido mayor que 50:</b> 51 = 3·17 no, 52 par no, <b>53</b> sí → d = 77. CLAVE = 2, 11, 0, 21, 4 → 2⁵³ = 19, 11⁵³ = 33, 0⁵³ = 0, 21⁵³ = 21, 4⁵³ = 75 → <b>[19, 33, 0, 21, 75]</b>, y con d = 77 vuelve a CLAVE.`)}
<h3>3. Detalles curiosos (y preguntables)</h3>
<ul><li><b>A y B nunca cambian:</b> 0ᵉ = 0 y 1ᵉ = 1. Por eso en CLAVE la A sigue siendo 0.</li>
<li>Algunas letras pueden quedar fijas por casualidad (aquí V = 21 → 21). Otra razón para no cifrar letra por letra.</li>
<li><b>El 2do Parcial y la “posición 100”:</b> con la posición 100 sale basura; con la 1000 (e = 5273) sale TECNOLOGIA. El examen se armó con la 1000.</li></ul>
<h3>4. Autoevaluación</h3>
${preg(`Con p=11, q=13, ¿es válido e = 25?`, `No: mcd(25, 120) = 5.`)}
${preg(`¿e = 7 cumple e = d?`, `7² = 49 ≢ 1 (mod 120) → no. (d = 103, porque 7·103 = 721 = 6·120 + 1.)`)}
`,

/* ------------------------------------------------ 35 */
'e no válido: choques': `
<h3>1. ¿Qué muestra el juego?</h3>
<p>Cifra las 26 letras (A=0 … Z=25) con n = 143 y el e que elijas, y pinta de rojo las letras que dan el <b>mismo número</b> que otra (choques).</p>
<h3>2. Ejemplo con e = 2 (no válido, porque mcd(2, 120) = 2)</h3>
${paso(1, `B = 1 → 1² = 1. M = 12 → 12² = 144 → 144 mod 143 = <b>1</b>. ¡B y M dan 1!`)}
${paso(2, `C = 2 → 4. Y = 24 → 576 mod 143 = 576 − 572 = <b>4</b>. ¡C e Y dan 4!`)}
${paso(3, `Si recibes un 1, ¿era B o M? Imposible saberlo → <b>no se puede descifrar</b>.`)}
<h3>3. ¿Por qué pasa?</h3>
${cuento(`Elevar al cuadrado pierde el signo: 3² = 9 y (−3)² = 9. En el reloj de 143, “−1” es 142 y “−12” es 131, etc. Así, x y su “opuesto” dan el mismo cuadrado. Lo mismo pasa con cualquier e que comparta factores con φ: varias bases distintas terminan en el mismo resultado.`)}
<p>Matemáticamente: si mcd(e, φ) = g > 1, la función x → xᵉ deja de ser “uno a uno” (inyectiva): cada resultado tiene g (o más) orígenes posibles. Y además e no tiene inverso → no existe d.</p>
<h3>4. Compara con un e válido</h3>
<p>Pon e = 7 en el juego: las 26 letras dan 26 números distintos. Ningún choque → se puede descifrar con d = 103.</p>
<h3>5. Para el examen (Final ej.2c)</h3>
<p>“Para los e no válidos, cifra las 26 letras y verifica si hay colisiones.” En Python: haces la lista <code>[pow(m, e, n) for m in range(26)]</code> y comparas <code>len(lista)</code> con <code>len(set(lista))</code>: si el set es más chico, hay repetidos.</p>
<h3>6. Autoevaluación</h3>
${preg(`¿Por qué e = 4 no puede funcionar con φ = 120?`, `mcd(4, 120) = 4 ≠ 1: no existe d y hay choques (B=1 y M=12 vuelven a dar 1).`)}
`,

/* ------------------------------------------------ 36 */
'RSA descifrando con TCR (Final ej.1)': `
<h3>1. ¿Qué pedía?</h3>
<p>p = 13, q = 17, e = 5, cifrado [163, 140, 215]. a) φ y d a mano. b) Descifrar haciendo la potencia <b>módulo 13 y módulo 17 por separado</b> con el exponente reducido. c) Juntar con TCR.</p>
<h3>2. Parte a) φ y d</h3>
${paso(1, `n = 13·17 = 221; φ = 12·16 = <b>192</b>.`)}
${paso(2, `Euclides: 192 = 38·5 + 2; 5 = 2·2 + 1.`)}
${paso(3, `Subida: 1 = 5 − 2·2 = 5 − 2·(192 − 38·5) = 5 − 2·192 + 76·5 = <b>77</b>·5 − 2·192.`)}
${paso(4, `d = <b>77</b>. Compruebo 5·77 = 385 = 2·192 + 1 ✔.`)}
<h3>3. Parte b) ¿Por qué separar en 13 y 17?</h3>
<p>Calcular 163⁷⁷ mod 221 a mano es horrible. Pero en un reloj chico (13 o 17) los números son pequeños, y por <b>Fermat</b> el exponente se reduce módulo p−1:</p>
${paso(1, `d mod (13 − 1) = 77 mod 12 = <b>5</b> (77 = 6·12 + 5).`)}
${paso(2, `d mod (17 − 1) = 77 mod 16 = <b>13</b> (77 = 4·16 + 13).`)}
<h3>4. Primer número: 163</h3>
${paso(1, `<b>Mod 13:</b> 163 mod 13 = 163 − 156 = 7 → 7⁵ mod 13: 7² = 49 ≡ 10; 7⁴ ≡ 10² = 100 ≡ 9; 7⁵ ≡ 9·7 = 63 ≡ <b>11</b>.`)}
${paso(2, `<b>Mod 17:</b> 163 mod 17 = 163 − 153 = 10 → 10¹³ mod 17: 10² = 100 ≡ 15 ≡ −2; 10⁴ ≡ 4; 10⁸ ≡ 16 ≡ −1; 10¹³ = 10⁸·10⁴·10 ≡ (−1)·4·10 = −40 ≡ −40 + 51 = <b>11</b>.`)}
${paso(3, `<b>TCR:</b> x ≡ 11 (13) y x ≡ 11 (17) → x = <b>11</b> (ya cumple las dos) → <b>L</b>.`)}
<h3>5. Segundo número: 140</h3>
<p>140 mod 13 = 10 → 10⁵ mod 13: 10² = 100 ≡ 9; 10⁴ ≡ 81 ≡ 3; 10⁵ ≡ 30 ≡ <b>4</b>. 140 mod 17 = 4 → 4¹³ mod 17: 4² = 16 ≡ −1; 4⁴ ≡ 1; 4¹² ≡ 1; 4¹³ ≡ <b>4</b>. TCR: x = <b>4</b> → <b>E</b>.</p>
<h3>6. Tercer número: 215</h3>
${paso(1, `215 mod 13 = 215 − 208 = 7 → 7⁵ ≡ <b>11</b> (igual que antes).`)}
${paso(2, `215 mod 17 = 215 − 204 = 11 → 11¹³ mod 17: 11² = 121 ≡ 2; 11⁴ ≡ 4; 11⁸ ≡ 16 ≡ −1; 11¹³ = 11⁸·11⁴·11 ≡ −1·4·11 = −44 ≡ −44 + 51 = <b>7</b>.`)}
${paso(3, `TCR: x = 13a + 11 ≡ 7 (17) → 13a ≡ −4 ≡ 13 → a ≡ 1 → x = 24 → <b>Y</b>.`)}
<p><b>Mensaje: LEY.</b></p>
<h3>7. ¿Para qué sirve en la vida real?</h3>
<p>Las bibliotecas de RSA guardan p, q, d mod (p−1) y d mod (q−1) y descifran exactamente así: es unas 4 veces más rápido que hacerlo con n directo.</p>
<h3>8. Autoevaluación</h3>
${preg(`¿Por qué se puede reducir d módulo 12 cuando trabajas en mod 13?`, `Por Fermat: a¹² ≡ 1 (mod 13), así que cada bloque de 12 en el exponente vale 1.`)}
`,

/* ------------------------------------------------ 37 */
'¿Es primo? Listas, Fermat y Miller-Rabin': `
<h3>1. ¿Por qué importa saber si un número es primo?</h3>
<p>RSA necesita dos primos. En los exámenes te dan una lista de candidatos y tienes que encontrar cuáles son primos y cuál par multiplicado da n.</p>
<h3>2. Método 1: división de prueba (números chicos)</h3>
${paso(1, `Prueba dividir entre 2, 3, 5, 7, 11, 13… hasta √n.`)}
${paso(2, `Si ninguno divide → primo.`)}
<p>Final: 209 = 11·19 ✗, 211 (√211 ≈ 14,5; no lo divide 2, 3, 5, 7, 11, 13) ✔, 217 = 7·31 ✗, 223 ✔, 221 = 13·17 ✗, 229 ✔. ¿Qué par da 47053? 211·223 = 47053 ✔.</p>
<h3>3. Método 2: test de Fermat (números grandes)</h3>
<p>Por Fermat, si n es primo, a<sup>n−1</sup> ≡ 1 (mod n). Entonces:</p>
${paso(1, `Elige una base a (ej. 2) y calcula a<sup>n−1</sup> mod n.`)}
${paso(2, `Si NO da 1 → <b>n es compuesto seguro</b>. Ej.: 2¹⁴ mod 15 = 4 ≠ 1 → 15 no es primo.`)}
${paso(3, `Si da 1 → “probablemente primo”, pero no es seguro.`)}
${ojo(`<b>Números de Carmichael:</b> compuestos que engañan a Fermat con TODAS las bases coprimas. El más chico es 561 = 3·11·17: 2⁵⁶⁰ mod 561 = 1, ¡pero no es primo!`)}
<h3>4. Método 3: Miller-Rabin (el que se usa de verdad)</h3>
${paso(1, `Escribe n − 1 = 2ˢ · d con d impar. Para 561: 560 = 2⁴ · 35 (s = 4, d = 35).`)}
${paso(2, `Calcula x = aᵈ mod n y luego elévalo al cuadrado s veces: con a = 2 → 263, 166, 67, 1.`)}
${paso(3, `<b>Regla:</b> n pasa si la cadena empieza en 1, o si aparece n − 1 (= −1) antes de llegar a 1.`)}
${paso(4, `Aquí llegamos a 1 desde 67 (no desde 560 = −1). Eso es imposible si n fuera primo (en un primo, las únicas raíces cuadradas de 1 son 1 y −1) → <b>561 es compuesto</b>. ¡Miller-Rabin atrapa a Carmichael!`)}
<p>Cada ronda (con una base al azar) se equivoca como mucho 1 de cada 4 veces. Con 40 rondas, la probabilidad de error es menor que (1/4)⁴⁰ ≈ 10⁻²⁴. Por eso el código del profe usa <code>secrets.randbelow</code> para elegir bases impredecibles.</p>
<h3>5. 2do Parcial: lista de 20 números de 15 cifras</h3>
<p>Probar divisores hasta √n (≈ 30 millones) para 20 números es lento → se aplica Miller-Rabin a cada uno → solo 487690648866877 y 573402081616921 son primos.</p>
<h3>6. Autoevaluación</h3>
${preg(`¿Qué concluyes si 3<sup>n−1</sup> mod n = 5?`, `n es compuesto, seguro.`)}
${preg(`¿Por qué Miller-Rabin es mejor que Fermat?`, `Porque detecta los números de Carmichael (revisa las raíces cuadradas de 1 en la cadena).`)}
`,

/* ------------------------------------------------ 38 */
'Fácil vs difícil': `
<h3>1. La idea central de la criptografía moderna</h3>
<p>Se buscan operaciones que sean <b>fáciles de hacer</b> pero <b>difíciles de deshacer</b> sin un secreto (“funciones trampa”). Toda la seguridad de RSA y Diffie-Hellman se apoya en eso.</p>
<h3>2. Las operaciones fáciles (tiempo polinomial: crecen “poco” con el tamaño)</h3>
<ul><li><b>MCD con Euclides:</b> cientos de pasos para números de 600 cifras.</li><li><b>Exponenciación modular:</b> unos 2·(bits) multiplicaciones con cuadrados sucesivos.</li><li><b>Saber si es primo:</b> Miller-Rabin (y AKS, que es exacto, desde 2002).</li><li><b>Multiplicar</b> p·q.</li></ul>
<h3>3. Las difíciles (nadie conoce un método rápido)</h3>
${paso(1, `<b>Factorizar:</b> dado n = p·q, hallar p y q. Base de RSA. El mejor método (criba de cuerpo de números) sigue tardando miles de años para 2048 bits.`)}
${paso(2, `<b>Logaritmo discreto:</b> dado g, p e y, hallar x en gˣ ≡ y (mod p). Ej.: 3ˣ ≡ 13 (mod 17) → probando: 3, 9, 10, 13 → x = 4. Con números chicos se prueba; con p de 600 cifras, imposible. Base de Diffie-Hellman.`)}
${clave(`“Difícil” es una <b>suposición</b> (nadie ha demostrado que no exista un método rápido). Si mañana alguien lo descubre, RSA cae. Por eso se dice “se cree que es difícil”.`)}
<h3>4. La amenaza cuántica</h3>
<p>El algoritmo de <b>Shor (1994)</b> factoriza y resuelve logaritmos discretos rápido… en una computadora cuántica grande, que todavía no existe con el tamaño necesario. Por eso se están adoptando algoritmos “post-cuánticos”.</p>
<h3>5. La tabla de herramientas, en una frase cada una</h3>
<ul><li><b>Euclides extendido</b> → calcular inversos (d de RSA).</li><li><b>Exponenciación rápida</b> → cifrar y descifrar.</li><li><b>Euler/Fermat</b> → achicar exponentes y explicar por qué RSA funciona.</li><li><b>TCR</b> → juntar restos; RSA 4× más rápido.</li><li><b>Miller-Rabin</b> → generar primos.</li></ul>
<h3>6. Primos compartidos (Tarea 4 ej.8) explicado</h3>
${paso(1, `N1 = 100160063 y N2 = 100440259 son dos claves RSA.`)}
${paso(2, `mcd(N1, N2) con Euclides (fácil, instantáneo) = <b>10007</b>.`)}
${paso(3, `N1 / 10007 = 10009 y N2 / 10007 = 10037 → ¡las dos factorizadas sin factorizar!`)}
${paso(4, `φ(N1) = 10006·10008 = 100140048; φ(N2) = 10006·10036 = 100420216 → con φ se calcula d de cada una.`)}
<p><b>Lección:</b> pasa en la vida real con dispositivos que generan primos con poca aleatoriedad (se encontraron miles de claves rotas así en internet).</p>
<h3>7. Autoevaluación</h3>
${preg(`¿Por qué no es un problema que n sea público?`, `Porque obtener p y q a partir de n (factorizar) es computacionalmente inviable con números grandes.`)}
`

});
