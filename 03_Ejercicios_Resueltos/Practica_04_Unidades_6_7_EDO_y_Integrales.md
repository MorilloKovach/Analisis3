# Práctica Resuelta 4 — Unidades 6 y 7: EDO e Integrales Dobles

Ejercicios resueltos paso a paso cubriendo absolutamente todos los subtemas de las Unidades 6 (EDO de 1.º orden) y 7 (Integrales dobles en coordenadas cartesianas) del programa 3639.

---

## Bloque A — Unidad 6: Ecuaciones Diferenciales Ordinarias (1.º Orden)

### Ejercicio 1 (Teorema de Existencia y Unicidad — Picard-Lindelöf)
Considere la EDO $y' = \dfrac{\sqrt{y - 1}}{x - 2}$.  
**(a)** Determine la mayor región abierta de $\mathbb{R}^2$ donde el Teorema de Existencia y Unicidad garantiza solución única para el PVI $y(x_0) = y_0$.  
**(b)** Analice si el teorema garantiza existencia y unicidad para: (i) $y(3) = 5$, (ii) $y(3) = 1$, (iii) $y(2) = 5$.

**Resolución:**
- **(a)** Aquí $f(x, y) = \dfrac{\sqrt{y - 1}}{x - 2}$ y su derivada parcial respecto de $y$ es:
  $$\frac{\partial f}{\partial y}(x, y) = \frac{1}{2(x - 2)\sqrt{y - 1}}$$
  - $f$ es continua en $\{(x,y) : x \neq 2 \;\wedge\; y \ge 1\}$.
  - $f_y$ es continua en el abierto $R = \{(x,y) \in \mathbb{R}^2 : x \neq 2 \;\wedge\; y > 1\}$ (los dos cuadrantes superiores separados por la recta vertical $x = 2$, estrictamente por encima de $y = 1$).
  Por lo tanto, el teorema garantiza existencia y unicidad local en todo punto $(x_0, y_0)$ con **$x_0 \neq 2$ y $y_0 > 1$**.
- **(b)**
  - **(i) $y(3) = 5$:** $(3, 5) \in R$ (cumple $3 \neq 2$ y $5 > 1$) $\implies$ **SÍ garantiza existencia y unicidad** en un entorno abierto de $x_0 = 3$.
  - **(ii) $y(3) = 1$:** $y_0 = 1$ está en el borde del dominio de $f$ y $f_y$ no existe allí $\implies$ el teorema **NO garantiza unicidad** (de hecho $y_1(x) \equiv 1$ es solución constante, y por separación de variables aparece otra solución $y_2(x) = 1 + \frac{1}{4}\ln^2(x-2)$ para $x \ge 3$ que también cumple $y_2(3) = 1$).
  - **(iii) $y(2) = 5$:** $x_0 = 2$ anula el denominador; $f$ no está definida en $(2, 5)$ $\implies$ el teorema **no aplica**.

---

### Ejercicio 2 (Problema geométrico: Trayectorias ortogonales)
Halle la familia de trayectorias ortogonales a la familia de parábolas $y = C x^2$ ($C \neq 0$) y determine la curva ortogonal que pasa por el punto $(2, 1)$.

**Resolución:**
1. **EDO de la familia original:** Derivamos $y = C x^2 \implies y' = 2Cx$. Como $C = \dfrac{y}{x^2}$ ($x \neq 0$), sustituimos para eliminar $C$:
   $$y' = 2\left(\frac{y}{x^2}\right)x = \frac{2y}{x}$$
2. **Condición de ortogonalidad:** Reemplazamos $y'$ por $-\dfrac{1}{y'}$:
   $$-\frac{1}{y'} = \frac{2y}{x} \implies y' = -\frac{x}{2y}$$
3. **Resolución (variables separables):**
   $$2y\,dy = -x\,dx \implies \int 2y\,dy = -\int x\,dx \implies y^2 = -\frac{x^2}{2} + K \iff \frac{x^2}{2} + y^2 = K \quad (K > 0)$$
   La familia ortogonal son **elipses** centradas en el origen con eje mayor horizontal.
4. **Curva particular por $(2, 1)$:**
   $$\frac{2^2}{2} + 1^2 = K \implies K = 3 \implies \frac{x^2}{6} + \frac{y^2}{3} = 1$$

---

### Ejercicio 3 (EDO Lineal de 1.º orden con PVI e intervalo maximal de solución)
Resuelva el PVI $\begin{cases} x y' + 2y = 4x^2 \\ y(1) = 2 \end{cases}$ e indique el intervalo maximal de validez de la solución.

**Resolución:**
1. **Forma normal** (dividiendo por $x \neq 0$):
   $$y' + \frac{2}{x}\,y = 4x$$
   Aquí $P(x) = \frac{2}{x}$ y $Q(x) = 4x$ son continuas en $(-\infty, 0)$ y en $(0, +\infty)$. Como el dato inicial está en $x_0 = 1 > 0$, la solución única del PVI vive en el intervalo maximal **$I = (0, +\infty)$**.
2. **Factor integrante** en $(0, +\infty)$:
   $$\mu(x) = e^{\int \frac{2}{x}\,dx} = e^{2\ln x} = x^2$$
3. **Multiplicación e integración:**
   $$x^2 y' + 2x y = 4x^3 \iff \frac{d}{dx}\big(x^2 y\big) = 4x^3$$
   Integrando ambos miembros:
   $$x^2 y = \int 4x^3\,dx = x^4 + C \implies y(x) = x^2 + \frac{C}{x^2}$$
4. **Condición inicial $y(1) = 2$:**
   $$2 = 1^2 + \frac{C}{1^2} \implies C = 1$$
5. **Solución del PVI:** $y(x) = x^2 + \dfrac{1}{x^2}$, válida en **$I = (0, +\infty)$**.
   *(Verificación rápida: $y' = 2x - \frac{2}{x^3} \implies x y' + 2y = (2x^2 - \frac{2}{x^2}) + (2x^2 + \frac{2}{x^2}) = 4x^2$, y $y(1)=2$. ✓)*

---

### Ejercicio 4 (EDO Lineal con coeficiente por tramos — Solución por intervalos)
Encuentre una solución continua en $[0, +\infty)$ para el PVI:
$$y' + y = f(x), \qquad y(0) = 0, \qquad \text{donde } f(x) = \begin{cases} 1 & \text{si } 0 \le x \le 1 \\ 0 & \text{si } x > 1 \end{cases}$$

**Resolución:**
El factor integrante es en ambos tramos $\mu(x) = e^{\int 1\,dx} = e^x$.
1. **Tramo 1 ($0 \le x \le 1$):** $y' + y = 1 \implies \frac{d}{dx}(e^x y) = e^x \implies e^x y = e^x + C_1 \implies y(x) = 1 + C_1 e^{-x}$.
   Usando $y(0) = 0$: $0 = 1 + C_1 \implies C_1 = -1$.
   Luego en $[0, 1]$: $y(x) = 1 - e^{-x}$.
2. **Valor en el punto de empalme $x = 1$:**
   $$\lim_{x\to 1^-} y(x) = 1 - e^{-1}$$
3. **Tramo 2 ($x > 1$):** $y' + y = 0 \implies y(x) = C_2 e^{-x}$.
   Exigiendo **continuidad en $x = 1$** ($\lim_{x\to 1^+} y(x) = \lim_{x\to 1^-} y(x)$):
   $$C_2 e^{-1} = 1 - e^{-1} \implies C_2 = e - 1$$
   Luego para $x > 1$: $y(x) = (e - 1)e^{-x} = e^{1-x} - e^{-x}$.
4. **Solución continua en $[0, +\infty)$:**
   $$y(x) = \begin{cases} 1 - e^{-x} & \text{si } 0 \le x \le 1 \\ (e - 1)e^{-x} & \text{si } x > 1 \end{cases}$$
   *(Notá que es continua en $x=1$, aunque $y'$ tiene un salto en $x=1$ debido a la discontinuidad de $f(x)$).*

---

### Ejercicio 5 (EDO Total Exacta con PVI)
Verifique que la ecuación $(2xy + \cos x)\,dx + (x^2 + 3y^2)\,dy = 0$ es total exacta y halle la solución particular que satisface $y(0) = 2$.

**Resolución:**
Identificamos $M(x,y) = 2xy + \cos x$ y $N(x,y) = x^2 + 3y^2$ (ambas de clase $C^\infty$ en $\mathbb{R}^2$, simplemente conexo).
1. **Test de exactitud:**
   $$\frac{\partial M}{\partial y} = 2x, \qquad \frac{\partial N}{\partial x} = 2x \implies M_y = N_x \quad \text{¡Es total exacta!}$$
2. **Búsqueda del potencial $U(x,y)$** tal que $U_x = M$ y $U_y = N$:
   $$U(x,y) = \int (2xy + \cos x)\,dx + g(y) = x^2 y + \operatorname{sen} x + g(y)$$
   Derivamos respecto de $y$ e igualamos a $N(x,y)$:
   $$U_y(x,y) = x^2 + g'(y) = x^2 + 3y^2 \implies g'(y) = 3y^2 \implies g(y) = y^3$$
   *(Control: los términos con $x$ se cancelaron exactamente. ✓)*
3. **Solución general implícita:** $x^2 y + \operatorname{sen} x + y^3 = C$.
4. **Condición inicial $y(0) = 2$:**
   $$0^2(2) + \operatorname{sen}(0) + 2^3 = C \implies C = 8$$
   **Solución particular (implícita):** $x^2 y + \operatorname{sen} x + y^3 = 8$.
   *(Conexión con Unidad 4: como $U_y(0,2) = 0^2 + 3(2)^2 = 12 \neq 0$, el TFI garantiza que esta relación define una única función $y = y(x) \in C^1$ cerca de $x = 0$ con $y(0) = 2$).*

---

### Ejercicio 6 (Aplicación de EDO lineal: Problema de mezclas en un tanque)
Un tanque contiene inicialmente $100\,\text{L}$ de agua con $10\,\text{kg}$ de sal disuelta. Ingresa salmuera con concentración $0{,}5\,\text{kg/L}$ a razón de $4\,\text{L/min}$, y la mezcla uniforme sale del tanque a la misma razón de $4\,\text{L/min}$.  
**(a)** Halle la cantidad de sal $A(t)$ (en kg) en el tanque en función del tiempo $t \ge 0$.  
**(b)** Calcule la cantidad de sal cuando $t \to +\infty$ y el tiempo necesario para alcanzar $30\,\text{kg}$.

**Resolución:**
- **(a)** Como el caudal de entrada es igual al de salida ($4\,\text{L/min}$), el volumen se mantiene constante: $V(t) = 100\,\text{L}$.
  - Tasa de entrada de sal: $R_e = 4\,\frac{\text{L}}{\text{min}} \cdot 0{,}5\,\frac{\text{kg}}{\text{L}} = 2\,\frac{\text{kg}}{\text{min}}$.
  - Tasa de salida de sal: $R_s = 4\,\frac{\text{L}}{\text{min}} \cdot \frac{A(t)}{100}\,\frac{\text{kg}}{\text{L}} = \frac{1}{25}A(t)\,\frac{\text{kg}}{\text{min}}$.
  - PVI lineal de 1.º orden:
    $$\frac{dA}{dt} + \frac{1}{25}A = 2, \qquad A(0) = 10$$
  - Factor integrante: $\mu(t) = e^{t/25}$.
    $$\frac{d}{dt}\left(e^{t/25} A\right) = 2 e^{t/25} \implies e^{t/25} A = 50 e^{t/25} + C \implies A(t) = 50 + C e^{-t/25}$$
  - Condición inicial $A(0) = 10$: $50 + C = 10 \implies C = -40$.
    $$A(t) = 50 - 40\,e^{-t/25} \quad (\text{kg}, \; t \ge 0)$$
- **(b)**
  - Estado estacionario: $\lim_{t\to+\infty} A(t) = 50\,\text{kg}$ (concentración límite $50/100 = 0{,}5\,\text{kg/L}$, igual a la entrante. ✓).
  - Tiempo para $A(t) = 30\,\text{kg}$:
    $$50 - 40 e^{-t/25} = 30 \implies 40 e^{-t/25} = 20 \implies e^{-t/25} = \frac{1}{2} \implies t = 25\ln 2 \approx 17{,}33\,\text{min}$$

---

## Bloque B — Unidad 7: Integrales Dobles Cartesianas

### Ejercicio 7 (Teorema de Fubini sobre un rectángulo)
Calcule $\displaystyle \iint_R \big(x^2 y + e^x \cos y\big)\,dA$, donde $R = [0, 1] \times \left[0, \frac{\pi}{2}\right]$.

**Resolución:**
Por linealidad y Fubini (cada sumando es producto de una función de $x$ por una de $y$ sobre un rectángulo):
$$\iint_R \big(x^2 y + e^x \cos y\big)\,dA = \left(\int_0^1 x^2\,dx\right)\left(\int_0^{\pi/2} y\,dy\right) + \left(\int_0^1 e^x\,dx\right)\left(\int_0^{\pi/2} \cos y\,dy\right)$$
$$= \left[\frac{x^3}{3}\right]_0^1 \cdot \left[\frac{y^2}{2}\right]_0^{\pi/2} + \big[e^x\big]_0^1 \cdot \big[\operatorname{sen} y\big]_0^{\pi/2} = \frac{1}{3}\cdot \frac{\pi^2}{8} + (e - 1)\cdot 1 = \frac{\pi^2}{24} + e - 1$$

---

### Ejercicio 8 (Región Tipo I y Tipo II — verificación en ambos órdenes)
Calcule $\displaystyle \iint_D (x + 2y)\,dA$, donde $D$ es la región del plano encerrada por la parábola $y = x^2$ y la recta $y = 2x$, planteando la integral primero como Tipo I y luego como Tipo II.

**Resolución:**
1. **Intersección de las fronteras:** $x^2 = 2x \implies x(x - 2) = 0 \implies x = 0,\; x = 2$. Los vértices son $(0, 0)$ y $(2, 4)$. Entre $0$ y $2$, la recta $y = 2x$ queda por encima de la parábola $y = x^2$.
2. **Como Región Tipo I ($dy\,dx$):** $0 \le x \le 2$, $x^2 \le y \le 2x$:
   $$\int_0^2 \int_{x^2}^{2x} (x + 2y)\,dy\,dx = \int_0^2 \Big[xy + y^2\Big]_{y=x^2}^{y=2x}\,dx = \int_0^2 \big(2x^2 + 4x^2 - x^3 - x^4\big)\,dx$$
   $$= \int_0^2 \big(6x^2 - x^3 - x^4\big)\,dx = \left[2x^3 - \frac{x^4}{4} - \frac{x^5}{5}\right]_0^2 = 16 - 4 - \frac{32}{5} = \frac{28}{5}$$
3. **Como Región Tipo II ($dx\,dy$):** Despejando $x$ en el primer cuadrante: pared izquierda $x = \frac{y}{2}$, pared derecha $x = \sqrt{y}$, con $0 \le y \le 4$:
   $$\int_0^4 \int_{y/2}^{\sqrt{y}} (x + 2y)\,dx\,dy = \int_0^4 \left[\frac{x^2}{2} + 2xy\right]_{x=y/2}^{x=\sqrt{y}}\,dy = \int_0^4 \left(\frac{y}{2} + 2y^{3/2} - \frac{y^2}{8} - y^2\right)dy$$
   $$= \int_0^4 \left(\frac{y}{2} + 2y^{3/2} - \frac{9}{8}y^2\right)dy = \left[\frac{y^2}{4} + \frac{4}{5}y^{5/2} - \frac{3}{8}y^3\right]_0^4 = 4 + \frac{128}{5} - 24 = \frac{28}{5} \quad \checkmark$$

---

### Ejercicio 9 (Cambio de orden de integración — integrando no elemental)
Calcule $\displaystyle I = \int_0^2 \int_{x/2}^{1} e^{y^2}\,dy\,dx$.

**Resolución:**
$e^{y^2}$ no tiene primitiva elemental respecto de $y$, por lo que **debemos cambiar el orden de integración**.
1. **Región actual (Tipo I):** $0 \le x \le 2$ y $\frac{x}{2} \le y \le 1$.
2. **Gráfico de $D$:** Triángulo limitado por $x = 0$ (eje $y$), $y = 1$ (techo horizontal) y $y = \frac{x}{2} \iff x = 2y$ (diagonal inferior). Vértices: $(0,0)$, $(0,1)$ y $(2,1)$.
3. **Reescritura como Tipo II ($dx\,dy$):** Barrido horizontal de $x = 0$ hasta $x = 2y$, para $0 \le y \le 1$:
   $$I = \int_0^1 \int_0^{2y} e^{y^2}\,dx\,dy = \int_0^1 2y\,e^{y^2}\,dy$$
4. **Cálculo** (sustitución $u = y^2$, $du = 2y\,dy$):
   $$I = \Big[e^{y^2}\Big]_0^1 = e^1 - e^0 = e - 1$$

---

### Ejercicio 10 (Cambio de orden que unifica dos integrales en una sola)
Invierta el orden de integración y calcule:
$$I = \int_0^1 \int_0^x (x + y)\,dy\,dx + \int_1^2 \int_0^{2 - x} (x + y)\,dy\,dx$$

**Resolución:**
1. **Regiones originales:**
   - $D_1 = \{(x,y) : 0 \le x \le 1,\; 0 \le y \le x\}$ (mitad izquierda del triángulo).
   - $D_2 = \{(x,y) : 1 \le x \le 2,\; 0 \le y \le 2 - x\}$ (mitad derecha del triángulo).
   La unión $D = D_1 \cup D_2$ es el triángulo de vértices $(0,0)$, $(2,0)$ y $(1,1)$.
2. **Descripción en orden Tipo II ($dx\,dy$):**
   Para cada $y \in [0, 1]$, la flecha horizontal entra por $x = y$ y sale por $x = 2 - y$. ¡Una sola integral!
   $$I = \int_0^1 \int_y^{2 - y} (x + y)\,dx\,dy$$
3. **Cálculo:**
   $$\int_y^{2-y} (x+y)\,dx = \left[\frac{x^2}{2} + xy\right]_y^{2-y} = \frac{(2-y)^2 - y^2}{2} + y\big((2-y) - y\big) = (2 - 2y) + 2y - 2y^2 = 2 - 2y^2$$
   $$I = \int_0^1 (2 - 2y^2)\,dy = \left[2y - \frac{2}{3}y^3\right]_0^1 = 2 - \frac{2}{3} = \frac{4}{3}$$

---

### Ejercicio 11 (Volumen de un sólido en el primer octante)
Calcule el volumen del tetraedro limitado por el plano $2x + 3y + z = 6$ y los tres planos coordenados ($x = 0$, $y = 0$, $z = 0$).

**Resolución:**
1. **Techo y piso:** $z_{\text{techo}} = 6 - 2x - 3y$, $z_{\text{piso}} = 0$.
2. **Proyección $D$ en el plano $xy$** (haciendo $z = 0$): $2x + 3y \le 6$, $x \ge 0$, $y \ge 0$. Es el triángulo de vértices $(0,0)$, $(3,0)$ y $(0,2)$.
   Como Tipo I: $0 \le x \le 3$, $0 \le y \le 2 - \frac{2}{3}x$.
3. **Integral doble de volumen:**
   $$V = \int_0^3 \int_0^{2 - \frac{2}{3}x} (6 - 2x - 3y)\,dy\,dx$$
   Integral interna (notemos que $6 - 2x = 3\left(2 - \frac{2}{3}x\right)$):
   $$\left[(6 - 2x)y - \frac{3}{2}y^2\right]_0^{2 - \frac{2}{3}x} = 3\left(2 - \frac{2}{3}x\right)^2 - \frac{3}{2}\left(2 - \frac{2}{3}x\right)^2 = \frac{3}{2}\left(\frac{2}{3}(3 - x)\right)^2 = \frac{2}{3}(3 - x)^2$$
   Integral externa:
   $$V = \int_0^3 \frac{2}{3}(3 - x)^2\,dx = \left[-\frac{2}{9}(3 - x)^3\right]_0^3 = 0 - \left(-\frac{2}{9}\cdot 27\right) = 6$$
   *(Verificación por geometría elemental: $V_{\text{tetraedro}} = \frac{1}{6}\cdot 3 \cdot 2 \cdot 6 = 6$. ✓)*

---

### Ejercicio 12 (Volumen sobre una región parabólica)
Calcule el volumen del sólido acotado por arriba por el plano $z = 4 - x - y$, por abajo por el plano $z = 0$, y lateralmente por el cilindro parabólico $y = x^2$ y el plano $y = 1$.

**Resolución:**
1. **Proyección $D$ en el plano $xy$:** encerrada por $y = x^2$ e $y = 1$. Intersecciones: $x^2 = 1 \implies x = \pm 1$.
   $$D = \{(x, y) : -1 \le x \le 1,\quad x^2 \le y \le 1\}$$
   Verificamos que el techo es positivo en todo $D$: como $x \le 1$ e $y \le 1$, resulta $z = 4 - x - y \ge 2 > 0$. ✓
2. **Integral de volumen:**
   $$V = \int_{-1}^1 \int_{x^2}^1 (4 - x - y)\,dy\,dx$$
   Integral interna:
   $$\left[(4 - x)y - \frac{y^2}{2}\right]_{y=x^2}^{y=1} = \left(4 - x - \frac{1}{2}\right) - \left(4x^2 - x^3 - \frac{x^4}{2}\right) = \frac{7}{2} - x - 4x^2 + x^3 + \frac{1}{2}x^4$$
   Integral externa en $[-1, 1]$ (los términos impares $-x$ y $x^3$ integran a $0$ sobre $[-1, 1]$, y los pares se duplican en $[0, 1]$):
   $$V = 2\int_0^1 \left(\frac{7}{2} - 4x^2 + \frac{1}{2}x^4\right)dx = 2\left[\frac{7}{2}x - \frac{4}{3}x^3 + \frac{1}{10}x^5\right]_0^1 = 2\left(\frac{7}{2} - \frac{4}{3} + \frac{1}{10}\right) = 7 - \frac{8}{3} + \frac{1}{5} = \frac{68}{15}$$
