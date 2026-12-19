# Práctica Resuelta 1 — Unidades 1, 2 y 3

Ejercicios resueltos paso a paso, graduados al nivel de la cátedra 3639 (UNLaM), con comentarios sobre dónde suelen aparecer errores en parciales.

---

## Bloque A — Unidad 1: Funciones, Topología, Superficies y Composición

### Ejercicio 1 (Dominio y topología)
Determine analíticamente el dominio de $f(x,y) = \dfrac{\ln(4 - x^2 - y^2)}{\sqrt{y - x^2}}$, descríbalo geométricamente y clasifíquelo topológicamente (abierto, cerrado, acotado, interior y frontera).

**Resolución:**
1. **Condiciones de existencia:**
   - Argumento del logaritmo estrictamente positivo: $4 - x^2 - y^2 > 0 \iff x^2 + y^2 < 4$ *(interior del círculo de centro $(0,0)$ y radio $2$, sin el borde)*.
   - Radicando en el denominador estrictamente positivo: $y - x^2 > 0 \iff y > x^2$ *(región estrictamente por encima de la parábola $y = x^2$, sin incluir la parábola)*.
2. **Dominio:**
   $$D_f = \big\{(x, y) \in \mathbb{R}^2 : x^2 + y^2 < 4 \;\wedge\; y > x^2\big\}$$
3. **Intersección de las curvas frontera:** Sustituyendo $y = x^2$ en $x^2 + y^2 = 4$:
   $$x^2 + x^4 = 4 \implies (x^2)^2 + x^2 - 4 = 0 \implies x^2 = \frac{-1 + \sqrt{17}}{2} \approx 1{,}5616 \implies x \approx \pm 1{,}250,\; y \approx 1{,}562$$
   Geométricamente, $D_f$ es la "lente" interior encerrada por abajo por el arco de parábola $y = x^2$ y por arriba por el arco superior de circunferencia $y = \sqrt{4 - x^2}$, ambos con **línea punteada**.
4. **Clasificación topológica:**
   - **Abierto:** **SÍ**, porque ambas desigualdades son estrictas (intersección de dos conjuntos abiertos); todo punto de $D_f$ es punto interior ($\operatorname{int}(D_f) = D_f$).
   - **Cerrado:** **NO**, ya que no contiene a ninguno de sus puntos frontera (por ej., $(0,0) \in \partial D_f$ pero $(0,0) \notin D_f$).
   - **Acotado:** **SÍ**, porque $D_f \subseteq B((0,0), 2)$.
   - **Frontera:** $\partial D_f = \{(x,y) : y = x^2,\; x^2 + y^2 \le 4\} \cup \{(x,y) : x^2 + y^2 = 4,\; y \ge x^2\}$.

---

### Ejercicio 2 (Curvas de nivel y superficies cuádricas)
**(a)** Describa las curvas de nivel y la gráfica de $f(x,y) = \sqrt{9 - x^2 - 9y^2}$.  
**(b)** Identifique y describa por trazas la superficie $x^2 - 4y^2 + z^2 = 4$.

**Resolución:**
- **(a)** Dominio: $9 - x^2 - 9y^2 \ge 0 \iff \frac{x^2}{9} + y^2 \le 1$ (región elíptica cerrada de semiejes $a=3$ en $x$, $b=1$ en $y$). Imagen: $[0, 3]$.
  - Curvas de nivel $f(x,y) = k$ (con $0 \le k \le 3$):
    $$9 - x^2 - 9y^2 = k^2 \iff x^2 + 9y^2 = 9 - k^2$$
    - Si $k = 3$: $x^2 + 9y^2 = 0 \implies$ un único punto $(0,0)$.
    - Si $0 \le k < 3$: $\frac{x^2}{9 - k^2} + \frac{y^2}{(9 - k^2)/9} = 1$, familia de **elipses concéntricas** en $(0,0)$ que se agrandan al disminuir $k$ hasta llegar a $\frac{x^2}{9} + y^2 = 1$ en $k=0$.
  - Gráfica ($z = \sqrt{9 - x^2 - 9y^2} \ge 0$): elevando al cuadrado, $\frac{x^2}{9} + y^2 + \frac{z^2}{9} = 1$ con $z \ge 0$, es decir el **semielipsoide superior** con vértices en $(\pm 3, 0, 0)$, $(0, \pm 1, 0)$ y $(0, 0, 3)$.
- **(b)** Reescribimos en forma canónica dividiendo por $4$:
  $$\frac{x^2}{4} - y^2 + \frac{z^2}{4} = 1$$
  Tiene dos signos $+$ y uno $-$ igualado a $1$: es un **hiperboloide circular de una hoja** cuyo eje de simetría es el **eje $y$**.
  - Cortes $y = k$: $x^2 + z^2 = 4(1 + k^2)$ $\implies$ **circunferencias** paralelas al plano $xz$ de radio $2\sqrt{1+k^2}$ (radio mínimo $2$ en $y=0$).
  - Traza $x = 0$: $\frac{z^2}{4} - y^2 = 1$ (**hipérbola** en el plano $yz$).
  - Traza $z = 0$: $\frac{x^2}{4} - y^2 = 1$ (**hipérbola** en el plano $xy$).

---

### Ejercicio 3 (Parametrización de curva intersección y composición)
**(a)** Parametrice la curva $\mathcal{C}$ intersección del cilindro $x^2 + y^2 = 4$ con el plano $z = 2x + 3y + 1$.  
**(b)** Dadas $\vec{g}(x,y) = \big(x + y,\; \ln(x - y)\big)$ y $f(u, v) = \sqrt{u - 1} + e^v$, halle la expresión de $h = f \circ \vec{g}$ y determine exactamente su dominio $D_h$.

**Resolución:**
- **(a)** Como $(x,y)$ satisface $x^2 + y^2 = 4$, parametrizamos la circunferencia de radio $2$:
  $$x(t) = 2\cos t, \qquad y(t) = 2\operatorname{sen} t, \qquad t \in [0, 2\pi]$$
  Sustituyendo en el plano obtenemos $z(t) = 4\cos t + 6\operatorname{sen} t + 1$. Luego:
  $$\vec{r}(t) = \big(2\cos t,\; 2\operatorname{sen} t,\; 4\cos t + 6\operatorname{sen} t + 1\big), \qquad t \in [0, 2\pi]$$
- **(b)** Compatibilidad: $\vec{g}: D_{\vec{g}} \subseteq \mathbb{R}^2 \to \mathbb{R}^2$ y $f: D_f \subseteq \mathbb{R}^2 \to \mathbb{R}$, luego $h = f \circ \vec{g}: D_h \subseteq \mathbb{R}^2 \to \mathbb{R}$ está bien definida.
  - Dominios individuales: $D_{\vec{g}} = \{(x,y) : x - y > 0\}$ y $D_f = \{(u,v) : u \ge 1\}$.
  - Expresión: $h(x,y) = f\big(x+y,\; \ln(x-y)\big) = \sqrt{x + y - 1} + e^{\ln(x-y)} = \sqrt{x + y - 1} + x - y$.
  - **¡Atención al dominio!** Exigimos $(x,y) \in D_{\vec{g}}$ **y** $\vec{g}(x,y) \in D_f$:
    $$D_h = \big\{(x,y) \in \mathbb{R}^2 : x - y > 0 \;\wedge\; x + y \ge 1\big\}$$
    *(Aunque $e^{\ln(x-y)}$ se simplificó a $x-y$, la condición $x - y > 0$ NO desaparece porque pertenece al dominio de $\vec{g}$. Además, $D_h$ no es ni abierto ni cerrado).*

---

## Bloque B — Unidad 2: Límites Dobles y Continuidad

### Ejercicio 4 (Límite doble que NO existe: trampa radiales vs. trayectorias curvas)
Estudie la existencia de $\displaystyle \lim_{(x,y)\to(0,0)} \frac{x^3 y}{x^6 + y^2}$.

**Resolución:**
1. **Límites iterados:**
   - $\lim_{x\to 0}\left(\lim_{y\to 0} \frac{x^3 y}{x^6+y^2}\right) = \lim_{x\to 0} \frac{0}{x^6} = 0$.
   - $\lim_{y\to 0}\left(\lim_{x\to 0} \frac{x^3 y}{x^6+y^2}\right) = \lim_{y\to 0} \frac{0}{y^2} = 0$.
   *(Ambos dan $0$: todavía no podemos concluir nada).*
2. **Límites radiales** ($y = m x$, $m \in \mathbb{R}$, más $x = 0$):
   $$\lim_{x\to 0} \frac{x^3 (m x)}{x^6 + m^2 x^2} = \lim_{x\to 0} \frac{m x^2}{x^4 + m^2} = 0 \quad (\text{si } m\neq 0;\; \text{y si } m=0 \text{ o } x=0 \text{ da } 0)$$
   *(Todos los radiales dan $0$, ¡pero mirá los exponentes del denominador: $x^6$ y $y^2$ se igualan cuando $y \sim x^3$!).*
3. **Trayectorias cúbicas** $y = k x^3$ ($k \in \mathbb{R}$):
   $$\lim_{x\to 0} \frac{x^3 (k x^3)}{x^6 + (k x^3)^2} = \lim_{x\to 0} \frac{k x^6}{(1 + k^2)x^6} = \frac{k}{1 + k^2}$$
   Para $k = 0$ el límite es $0$; para $k = 1$ es $\frac{1}{2} \neq 0$. Por unicidad del límite, **no existe el límite doble**.

---

### Ejercicio 5 (Límites dobles que SÍ existen — demostración por acotación)
Calcule y demuestre el valor de:  
**(a)** $\displaystyle \lim_{(x,y)\to(0,0)} \frac{x^2 y - y^3}{x^2 + y^2}$  
**(b)** $\displaystyle \lim_{(x,y)\to(1,0)} \frac{(x - 1)^2 y}{(x - 1)^2 + y^2}$

**Resolución:**
- **(a)** Por iterados y rectas el candidato es $L = 0$. Demostremos por acotación:
  $$0 \le \left|\frac{x^2 y - y^3}{x^2 + y^2} - 0\right| = \frac{|y|\,|x^2 - y^2|}{x^2 + y^2}$$
  Usando desigualdad triangular $|x^2 - y^2| \le x^2 + y^2$:
  $$0 \le \frac{|y|\,|x^2 - y^2|}{x^2 + y^2} \le |y|\,\frac{x^2 + y^2}{x^2 + y^2} = |y|$$
  Como $\lim_{(x,y)\to(0,0)} |y| = 0$, por el Teorema de Intercalación (Sándwich) queda demostrado que el límite existe y vale **$0$**.
- **(b)** Hacemos la traslación $u = x - 1$, $v = y$, de modo que $(u, v) \to (0, 0)$:
  $$0 \le \left|\frac{u^2 v}{u^2 + v^2}\right| = |v| \cdot \underbrace{\frac{u^2}{u^2 + v^2}}_{\le 1} \le |v| \xrightarrow[(u,v)\to(0,0)]{} 0$$
  Luego el límite doble existe y vale **$0$**.

---

### Ejercicio 6 (Continuidad y clasificación de discontinuidad)
Dada $f(x, y) = \begin{cases} \dfrac{1 - \cos\!\left(\sqrt{x^2 + y^2}\right)}{x^2 + y^2} & \text{si } (x,y) \neq (0,0) \\ k & \text{si } (x,y) = (0,0) \end{cases}$, estudie la continuidad en $\mathbb{R}^2$ según el parámetro $k \in \mathbb{R}$.

**Resolución:**
- Para $(x,y) \neq (0,0)$, $f$ es cociente y composición de funciones continuas con denominador $x^2 + y^2 > 0$, por lo tanto es **continua en $\mathbb{R}^2 \setminus \{(0,0)\}$** para cualquier $k$.
- En $(0,0)$, definimos $r = \sqrt{x^2 + y^2}$. Cuando $(x,y) \to (0,0)$, se tiene $r \to 0^+$ independientemente de la trayectoria (la función depende únicamente de $r$):
  $$\lim_{(x,y)\to(0,0)} f(x,y) = \lim_{r \to 0^+} \frac{1 - \cos r}{r^2} = \lim_{r\to 0^+} \frac{(1-\cos r)(1+\cos r)}{r^2(1+\cos r)} = \lim_{r\to 0^+} \left(\frac{\operatorname{sen} r}{r}\right)^2 \frac{1}{1+\cos r} = 1^2 \cdot \frac{1}{2} = \frac{1}{2}$$
- **Conclusión:**
  - Si $k = \dfrac{1}{2}$: $f$ es **continua en todo $\mathbb{R}^2$**.
  - Si $k \neq \dfrac{1}{2}$: $f$ presenta una **discontinuidad evitable** en $(0,0)$.

---

## Bloque C — Unidad 3: Diferenciabilidad, Gradiente y Regla de la Cadena

### Ejercicio 7 (Curva parametrizada: recta tangente y plano normal)
Dada la curva $\vec{r}(t) = \big(t^2,\; e^{t-1},\; \ln t + 2t\big)$ ($t > 0$), halle las ecuaciones de la recta tangente y del plano normal en el punto $P_0 = (1, 1, 2)$.

**Resolución:**
1. **Hallar $t_0$:** $\vec{r}(t_0) = (1, 1, 2) \implies e^{t_0 - 1} = 1 \implies t_0 = 1$. Verificamos las otras dos componentes: $1^2 = 1$ y $\ln 1 + 2(1) = 2$. Correcto: $t_0 = 1$.
2. **Vector velocidad (tangente):**
   $$\vec{r}'(t) = \left(2t,\; e^{t-1},\; \frac{1}{t} + 2\right) \implies \vec{r}'(1) = (2,\; 1,\; 3) \neq \vec{0}$$
3. **Recta tangente en $P_0$:**
   $$L_T:\; (x, y, z) = (1, 1, 2) + \lambda\,(2, 1, 3), \qquad \lambda \in \mathbb{R}$$
4. **Plano normal en $P_0$:** $\vec{r}'(1)\cdot (X - P_0) = 0$:
   $$2(x - 1) + 1(y - 1) + 3(z - 2) = 0 \iff 2x + y + 3z = 9$$

---

### Ejercicio 8 (Análisis completo de diferenciabilidad por definición — clásico de parcial)
Estudie la continuidad, la existencia de derivadas parciales, las derivadas direccionales y la diferenciabilidad en $(0,0)$ de:
$$f(x, y) = \begin{cases} \dfrac{x^3 - y^3}{x^2 + y^2} & \text{si } (x, y) \neq (0, 0) \\ 0 & \text{si } (x, y) = (0, 0) \end{cases}$$

**Resolución:**
1. **Continuidad en $(0,0)$:**
   $$|f(x,y) - 0| \le \frac{|x|^3 + |y|^3}{x^2 + y^2} = |x|\underbrace{\frac{x^2}{x^2+y^2}}_{\le 1} + |y|\underbrace{\frac{y^2}{x^2+y^2}}_{\le 1} \le |x| + |y| \xrightarrow[(x,y)\to(0,0)]{} 0$$
   Luego $\lim_{(x,y)\to(0,0)} f(x,y) = 0 = f(0,0)$ $\implies$ **$f$ es continua en $(0,0)$**.
2. **Derivadas parciales en $(0,0)$ (por definición):**
   $$f_x(0,0) = \lim_{h\to 0}\frac{f(h, 0) - f(0,0)}{h} = \lim_{h\to 0}\frac{h^3/h^2}{h} = 1$$
   $$f_y(0,0) = \lim_{k\to 0}\frac{f(0, k) - f(0,0)}{k} = \lim_{k\to 0}\frac{-k^3/k^2}{k} = -1$$
   Por lo tanto $\nabla f(0,0) = (1, -1)$.
3. **Derivadas direccionales en $(0,0)$ (por definición, NO con el gradiente):**
   Para cualquier versor $\hat{u} = (u_1, u_2)$ ($u_1^2 + u_2^2 = 1$):
   $$D_{\hat{u}} f(0,0) = \lim_{h\to 0} \frac{f(h u_1, h u_2) - f(0,0)}{h} = \lim_{h\to 0} \frac{h^3(u_1^3 - u_2^3)}{h\cdot h^2(u_1^2 + u_2^2)} = u_1^3 - u_2^3$$
   Existen **todas** las derivadas direccionales en $(0,0)$.
4. **Diferenciabilidad en $(0,0)$:**
   - *Camino rápido (por contrarrecíproco):* Si $f$ fuera diferenciable en $(0,0)$, debería cumplirse $D_{\hat{u}} f(0,0) = \nabla f(0,0)\cdot \hat{u} = u_1 - u_2$ para todo versor $\hat{u}$. Sin embargo, tomando $\hat{u} = \left(\frac{3}{5}, \frac{4}{5}\right)$:
     $$D_{\hat{u}} f(0,0) = \frac{27}{125} - \frac{64}{125} = -\frac{37}{125} \;\neq\; \frac{3}{5} - \frac{4}{5} = -\frac{1}{5} = -\frac{25}{125}$$
     Luego **$f$ NO es diferenciable en $(0,0)$**.
   - *Verificación por definición directa:*
     $$L = \lim_{(h,k)\to(0,0)} \frac{\frac{h^3 - k^3}{h^2+k^2} - 0 - 1\cdot h - (-1)\cdot k}{\sqrt{h^2+k^2}} = \lim_{(h,k)\to(0,0)} \frac{h k^2 - h^2 k}{(h^2+k^2)^{3/2}}$$
     Por la recta $k = -h$ ($h > 0$): $\frac{2h^3}{(2h^2)^{3/2}} = \frac{2h^3}{2\sqrt{2} h^3} = \frac{1}{\sqrt{2}} \neq 0$. Confirmado: **NO es diferenciable en $(0,0)$**.

---

### Ejercicio 9 (Plano tangente, recta normal y aproximación lineal)
Sea $f(x,y) = \sqrt{20 - x^2 - 7y^2}$.  
**(a)** Justifique que $f$ es diferenciable en $P_0 = (2, 1)$ y halle el plano tangente y la recta normal a la superficie $z = f(x,y)$ en $Q_0 = (2, 1, f(2,1))$.  
**(b)** Use la función lineal aproximante para estimar $f(1{,}97;\; 1{,}03)$.

**Resolución:**
- **(a)** El dominio donde el radicando es positivo es el abierto $U = \{(x,y) : x^2 + 7y^2 < 20\}$. Como $2^2 + 7(1)^2 = 11 < 20$, $P_0 = (2, 1) \in U$ y $z_0 = f(2,1) = \sqrt{20 - 11} = 3$.
  Calculamos las derivadas parciales en $U$:
  $$f_x(x,y) = \frac{-x}{\sqrt{20 - x^2 - 7y^2}}, \qquad f_y(x,y) = \frac{-7y}{\sqrt{20 - x^2 - 7y^2}}$$
  Ambas parciales son **continuas** en $U$ ($f \in C^1(U)$), por lo cual $f$ es **diferenciable en $(2,1)$**.
  Evaluando en $(2,1)$:
  $$f_x(2,1) = -\frac{2}{3}, \qquad f_y(2,1) = -\frac{7}{3}$$
  - **Función lineal aproximante y Plano tangente:**
    $$z = L(x,y) = 3 - \frac{2}{3}(x - 2) - \frac{7}{3}(y - 1) \iff 2x + 7y + 3z = 20$$
  - **Recta normal:** Un vector normal es $\vec{N}_0 = (-2/3,\; -7/3,\; -1)$; multiplicando por $-3$ tomamos el vector paralelo más cómodo $\vec{N} = (2, 7, 3)$:
    $$L_N:\; (x, y, z) = (2, 1, 3) + \lambda\,(2, 7, 3), \qquad \lambda \in \mathbb{R}$$
- **(b)** Con $dx = 1{,}97 - 2 = -0{,}03$ y $dy = 1{,}03 - 1 = 0{,}03$:
  $$f(1{,}97;\; 1{,}03) \approx L(1{,}97;\; 1{,}03) = 3 - \frac{2}{3}(-0{,}03) - \frac{7}{3}(0{,}03) = 3 + 0{,}02 - 0{,}07 = 2{,}95$$
  *(El valor exacto es $\sqrt{8{,}6928} \approx 2{,}94836$: error menor al $0{,}06\%$).*

---

### Ejercicio 10 (Gradiente, derivada direccional y máximo crecimiento en $\mathbb{R}^3$)
La temperatura en el espacio está dada por $T(x,y,z) = x^2 e^{y-z} + yz^2$. En el punto $P_0 = (1, 2, 2)$:  
**(a)** Calcule la razón de cambio de $T$ en dirección hacia $Q = (3, 1, 4)$.  
**(b)** ¿En qué dirección unitaria crece más rápidamente $T$ y cuál es esa tasa máxima?

**Resolución:**
Como $T \in C^\infty(\mathbb{R}^3)$, es diferenciable en $P_0$ y podemos usar la fórmula del gradiente:
$$\nabla T(x,y,z) = \big(2x e^{y-z},\; x^2 e^{y-z} + z^2,\; -x^2 e^{y-z} + 2yz\big)$$
En $P_0 = (1, 2, 2)$ ($e^{2-2} = 1$):
$$\nabla T(1,2,2) = (2,\; 1+4,\; -1+8) = (2,\; 5,\; 7)$$
- **(a)** Vector dirección: $\vec{v} = Q - P_0 = (3-1,\; 1-2,\; 4-2) = (2, -1, 2)$. Su norma es $\|\vec{v}\| = \sqrt{4+1+4} = 3$, por lo que el versor es $\hat{u} = \left(\frac{2}{3}, -\frac{1}{3}, \frac{2}{3}\right)$.
  $$D_{\hat{u}} T(1,2,2) = \nabla T(1,2,2)\cdot \hat{u} = 2\cdot\frac{2}{3} + 5\cdot\left(-\frac{1}{3}\right) + 7\cdot\frac{2}{3} = \frac{4 - 5 + 14}{3} = \frac{13}{3}$$
- **(b)** Dirección unitaria de máximo crecimiento:
  $$\hat{u}_{\max} = \frac{\nabla T(1,2,2)}{\|\nabla T(1,2,2)\|} = \frac{(2, 5, 7)}{\sqrt{4 + 25 + 49}} = \left(\frac{2}{\sqrt{78}},\; \frac{5}{\sqrt{78}},\; \frac{7}{\sqrt{78}}\right)$$
  Tasa máxima de crecimiento: $D_{\hat{u}_{\max}} T(1,2,2) = \|\nabla T(1,2,2)\| = \sqrt{78} \approx 8{,}832$.

---

### Ejercicio 11 (Regla de la Cadena Caso I y Caso II con matriz Jacobiana)
**(a) Caso I:** Sea $w = f(x,y,z) = x^2 y + \operatorname{sen}(yz)$ y la trayectoria $\vec{r}(t) = (e^t,\; t^2,\; \pi t)$. Calcule $\dfrac{dw}{dt}\Big|_{t=1}$.  
**(b) Caso II:** Sea $h(x, y) = f(x^2 - y,\; x y^2)$, donde $f \in C^1(\mathbb{R}^2)$ cumple $f(3, 2) = 5$ y $\nabla f(3, 2) = (-1, 4)$. Halle $\nabla h(2, 1)$ y el plano tangente a $z = h(x, y)$ en el punto correspondiente a $(2, 1)$.

**Resolución:**
- **(a)** Por Regla de la Cadena Caso I: $\frac{dw}{dt}\big|_{t=1} = \nabla f(\vec{r}(1)) \cdot \vec{r}'(1)$.
  - En $t = 1$: $\vec{r}(1) = (e,\; 1,\; \pi)$ y $\vec{r}'(t) = (e^t,\; 2t,\; \pi) \implies \vec{r}'(1) = (e,\; 2,\; \pi)$.
  - Gradiente de $f$: $\nabla f(x,y,z) = \big(2xy,\; x^2 + z\cos(yz),\; y\cos(yz)\big)$.
  - Evaluando en $\vec{r}(1) = (e, 1, \pi)$ (como $\cos\pi = -1$):
    $$\nabla f(e, 1, \pi) = (2e,\; e^2 - \pi,\; -1)$$
  - Producto escalar:
    $$\frac{dw}{dt}\Big|_{t=1} = (2e)(e) + (e^2 - \pi)(2) + (-1)(\pi) = 2e^2 + 2e^2 - 2\pi - \pi = 4e^2 - 3\pi$$
- **(b)** Definimos $\vec{g}(x,y) = (u(x,y), v(x,y)) = (x^2 - y,\; x y^2)$, de modo que $h = f \circ \vec{g}$.
  - En $(x_0, y_0) = (2, 1)$: $\vec{g}(2,1) = (2^2 - 1,\; 2\cdot 1^2) = (3, 2)$, y $h(2,1) = f(3, 2) = 5$.
  - Matriz Jacobiana de $\vec{g}$:
    $$D\vec{g}(x, y) = \begin{pmatrix} u_x & u_y \\ v_x & v_y \end{pmatrix} = \begin{pmatrix} 2x & -1 \\ y^2 & 2xy \end{pmatrix} \implies D\vec{g}(2, 1) = \begin{pmatrix} 4 & -1 \\ 1 & 4 \end{pmatrix}$$
  - Por la Regla de la Cadena en forma matricial:
    $$Dh(2, 1) = Df(3, 2)\cdot D\vec{g}(2, 1) = \begin{pmatrix} -1 & 4 \end{pmatrix} \begin{pmatrix} 4 & -1 \\ 1 & 4 \end{pmatrix} = \begin{pmatrix} -4 + 4 & 1 + 16 \end{pmatrix} = \begin{pmatrix} 0 & 17 \end{pmatrix}$$
  - Luego $\nabla h(2, 1) = (0, 17)$, y como $h$ es diferenciable (composición de funciones $C^1$), el plano tangente en $(2, 1, 5)$ es:
    $$z = 5 + 0(x - 2) + 17(y - 1) \iff 17y - z = 12$$
