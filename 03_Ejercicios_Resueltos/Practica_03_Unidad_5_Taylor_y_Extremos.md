# Práctica Resuelta 3 — Unidad 5: Taylor y Extremos

Ejercicios resueltos paso a paso sobre derivadas sucesivas, Teorema de Schwarz, Polinomio de Taylor, extremos libres (incluyendo caso dudoso $H=0$), Multiplicadores de Lagrange, clasificación con Hessiano orlado y problemas de distancias y optimización.

---

### Ejercicio 1 (Derivadas parciales sucesivas y Teorema de Schwarz)
Dada $f(x, y) = e^{2x}\operatorname{sen}(xy) + x^3 y^2$, calcule todas sus derivadas parciales de primer y segundo orden y verifique el Teorema de Schwarz.

**Resolución:**
Como $f$ es combinación (suma, producto y composición) de funciones exponenciales, trigonométricas y polinomiales, se tiene $f \in C^\infty(\mathbb{R}^2)$; en particular $f_{xy}$ y $f_{yx}$ son continuas en todo $\mathbb{R}^2$, por lo que el Teorema de Schwarz garantiza $f_{xy}(x,y) = f_{yx}(x,y)$.

1. **Primer orden:**
   $$f_x(x,y) = 2e^{2x}\operatorname{sen}(xy) + y e^{2x}\cos(xy) + 3x^2 y^2$$
   $$f_y(x,y) = x e^{2x}\cos(xy) + 2x^3 y$$
2. **Segundo orden puras:**
   $$f_{xx}(x,y) = (4 - y^2)e^{2x}\operatorname{sen}(xy) + 4y e^{2x}\cos(xy) + 6x y^2$$
   $$f_{yy}(x,y) = -x^2 e^{2x}\operatorname{sen}(xy) + 2x^3$$
3. **Segundo orden cruzadas:**
   $$f_{xy} = \frac{\partial}{\partial y}(f_x) = 2x e^{2x}\cos(xy) + e^{2x}\cos(xy) - x y e^{2x}\operatorname{sen}(xy) + 6x^2 y = (2x+1)e^{2x}\cos(xy) - xy e^{2x}\operatorname{sen}(xy) + 6x^2 y$$
   $$f_{yx} = \frac{\partial}{\partial x}(f_y) = e^{2x}\cos(xy) + 2x e^{2x}\cos(xy) - x y e^{2x}\operatorname{sen}(xy) + 6x^2 y = (2x+1)e^{2x}\cos(xy) - xy e^{2x}\operatorname{sen}(xy) + 6x^2 y$$
Se verifica efectivamente $f_{xy}(x,y) = f_{yx}(x,y)$ en todo $\mathbb{R}^2$. ✓

---

### Ejercicio 2 (Polinomio de Taylor de orden 2 y aproximación numérica)
Sea $f(x, y) = \ln(x^2 + y)$.  
**(a)** Halle el polinomio de Taylor de orden 2 centrado en $P_0 = (1, 0)$.  
**(b)** Compare las aproximaciones de $f(1{,}1;\; -0{,}05)$ con $P_1$ (orden 1) y con $P_2$ (orden 2).

**Resolución:**
- **(a)** El dominio es el abierto $x^2 + y > 0$, que contiene a $P_0 = (1, 0)$, y $f \in C^\infty$ en dicho abierto. Evaluamos $f$ y sus derivadas en $P_0 = (1, 0)$ (donde $x^2 + y = 1$):
  - $f(1, 0) = \ln(1) = 0$.
  - $f_x = \dfrac{2x}{x^2 + y} \implies f_x(1, 0) = 2$.
  - $f_y = \dfrac{1}{x^2 + y} \implies f_y(1, 0) = 1$.
  - $f_{xx} = \dfrac{2(x^2+y) - 4x^2}{(x^2+y)^2} = \dfrac{2y - 2x^2}{(x^2+y)^2} \implies f_{xx}(1, 0) = -2$.
  - $f_{xy} = \dfrac{-2x}{(x^2+y)^2} \implies f_{xy}(1, 0) = -2$ (por Schwarz, $f_{yx}(1,0) = -2$).
  - $f_{yy} = \dfrac{-1}{(x^2+y)^2} \implies f_{yy}(1, 0) = -1$.

  Con $h = x - 1$ y $k = y - 0 = y$:
  $$P_2(x, y) = f(1,0) + f_x(1,0)h + f_y(1,0)k + \frac{1}{2}\Big[f_{xx}(1,0)h^2 + 2f_{xy}(1,0)hk + f_{yy}(1,0)k^2\Big]$$
  $$P_2(x, y) = 2(x - 1) + y - (x - 1)^2 - 2(x - 1)y - \frac{1}{2}y^2$$

- **(b)** En $(x, y) = (1{,}1;\; -0{,}05)$, tenemos $h = 0{,}1$ y $k = -0{,}05$:
  - **Orden 1:** $P_1(1{,}1;\; -0{,}05) = 2(0{,}1) + (-0{,}05) = 0{,}15$.
  - **Orden 2:**
    $$P_2(1{,}1;\; -0{,}05) = 0{,}15 - (0{,}1)^2 - 2(0{,}1)(-0{,}05) - \frac{1}{2}(-0{,}05)^2 = 0{,}15 - 0{,}01 + 0{,}01 - 0{,}00125 = 0{,}14875$$
  *(Valor exacto: $\ln(1{,}1^2 - 0{,}05) = \ln(1{,}16) \approx 0{,}14842$. El error bajó de $0{,}00158$ con $P_1$ a apenas $0{,}00033$ con $P_2$).*

---

### Ejercicio 3 (Extremos locales y punto de ensilladura — Criterio del Hessiano)
Halle y clasifique todos los puntos críticos de $f(x, y) = x^3 + y^3 - 3xy$.

**Resolución:**
$f \in C^\infty(\mathbb{R}^2)$, luego los puntos críticos son únicamente los puntos estacionarios ($\nabla f = \vec{0}$):
$$\begin{cases} f_x = 3x^2 - 3y = 0 \implies y = x^2 \\ f_y = 3y^2 - 3x = 0 \implies y^2 = x \end{cases}$$
Sustituyendo $y = x^2$ en la segunda ecuación:
$$(x^2)^2 - x = 0 \implies x^4 - x = 0 \implies x(x^3 - 1) = 0 \implies x = 0 \;\vee\; x = 1$$
Obtenemos dos puntos críticos: $P_1 = (0, 0)$ y $P_2 = (1, 1)$.

Calculamos la matriz Hessiana general:
$$f_{xx} = 6x, \qquad f_{yy} = 6y, \qquad f_{xy} = -3 \implies H(x,y) = (6x)(6y) - (-3)^2 = 36xy - 9$$

| Punto crítico | $f_{xx}$ | $H = f_{xx}f_{yy} - f_{xy}^2$ | Clasificación | Valor de $f$ |
| :---: | :---: | :---: | :--- | :---: |
| $P_1(0, 0)$ | $0$ | $-9 < 0$ | **Punto de ensilladura** | $f(0,0) = 0$ |
| $P_2(1, 1)$ | $6 > 0$ | $27 > 0$ | **Mínimo local estricto** | $f(1,1) = -1$ |

---

### Ejercicio 4 (Extremos locales con caso dudoso $H = 0$)
Halle y clasifique los puntos críticos de $f(x, y) = x^4 + y^4 - 2(x - y)^2$.

**Resolución:**
1. **Puntos críticos ($\nabla f = \vec{0}$):**
   $$\begin{cases} f_x = 4x^3 - 4(x - y) = 0 \implies x^3 = x - y \\ f_y = 4y^3 + 4(x - y) = 0 \implies y^3 = -(x - y) \end{cases}$$
   Sumando ambas ecuaciones: $x^3 + y^3 = 0 \implies (x + y)(x^2 - xy + y^2) = 0$. Como $x^2 - xy + y^2 > 0$ salvo en $(0,0)$, la única solución real es $y = -x$.
   Reemplazando $y = -x$ en la primera ecuación:
   $$x^3 = x - (-x) = 2x \implies x(x^2 - 2) = 0 \implies x = 0,\; x = \sqrt{2},\; x = -\sqrt{2}$$
   Los tres puntos críticos son: $P_1(0, 0)$, $P_2(\sqrt{2}, -\sqrt{2})$ y $P_3(-\sqrt{2}, \sqrt{2})$.

2. **Matriz Hessiana:**
   $$f_{xx} = 12x^2 - 4, \qquad f_{yy} = 12y^2 - 4, \qquad f_{xy} = 4$$
   - En $P_2(\sqrt{2}, -\sqrt{2})$ y $P_3(-\sqrt{2}, \sqrt{2})$ (donde $x^2 = y^2 = 2$):
     $f_{xx} = 20 > 0$, $f_{yy} = 20$, $f_{xy} = 4 \implies H = 20\cdot 20 - 16 = 384 > 0$.
     Ambos son **mínimos locales estrictos**, con valor $f(\pm\sqrt{2}, \mp\sqrt{2}) = 4 + 4 - 2(2\sqrt{2})^2 = -8$.
   - En $P_1(0, 0)$:
     $f_{xx}(0,0) = -4$, $f_{yy}(0,0) = -4$, $f_{xy}(0,0) = 4 \implies H(0,0) = (-4)(-4) - 4^2 = 0$.
     **El criterio del Hessiano NO decide.** Analizamos directamente el signo de $\Delta f(x,y) = f(x,y) - f(0,0) = x^4 + y^4 - 2(x - y)^2$ por trayectorias cercanas a $(0,0)$:
     - Sobre la recta $y = x$: $\Delta f(x, x) = 2x^4 > 0$ para todo $x \neq 0$.
     - Sobre la recta $y = -x$: $\Delta f(x, -x) = 2x^4 - 8x^2 = 2x^2(x^2 - 4) < 0$ para $0 < |x| < 2$.
     Como $\Delta f$ toma valores positivos y negativos en todo entorno de $(0,0)$, **$P_1(0, 0)$ es un punto de ensilladura**.

---

### Ejercicio 5 (Multiplicadores de Lagrange sobre conjunto compacto — Weierstrass)
Determine los extremos absolutos (y clasifique todos los puntos críticos condicionados) de $f(x, y) = x^2 + 2y^2 - 2x$ sobre la circunferencia $x^2 + y^2 = 4$.

**Resolución:**
- **Verificación de hipótesis:** $f, g \in C^\infty(\mathbb{R}^2)$, donde $g(x,y) = x^2 + y^2 - 4$. El conjunto $S = \{g = 0\}$ es una circunferencia, es decir **cerrado y acotado (compacto)** $\implies$ por el Teorema de Weierstrass, $f$ alcanza máximo y mínimo absolutos en $S$.
- **Regularidad de la restricción:** $\nabla g(x,y) = (2x, 2y) = (0,0)$ solo en $(0,0) \notin S$, luego todos los puntos de $S$ son regulares.
- **Función Lagrangiana:** $\mathcal{L}(x, y, \lambda) = x^2 + 2y^2 - 2x - \lambda(x^2 + y^2 - 4)$.
- **Sistema de Lagrange ($\nabla \mathcal{L} = \vec{0}$):**
  $$\begin{cases}
  (1)\; 2x - 2 - 2\lambda x = 0 \iff x - 1 = \lambda x \\
  (2)\; 4y - 2\lambda y = 0 \iff 2y(2 - \lambda) = 0 \\
  (3)\; x^2 + y^2 = 4
  \end{cases}$$
  De $(2)$ abrimos los dos casos posibles (¡nunca dividir por $y$ sin contemplar $y=0$!):
  - **Caso 1 ($y = 0$):** De $(3)$, $x^2 = 4 \implies x = 2$ o $x = -2$.
    - $P_1 = (2, 0)$ (con $\lambda = \frac{1}{2}$): $f(2, 0) = 4 + 0 - 4 = 0$.
    - $P_2 = (-2, 0)$ (con $\lambda = \frac{3}{2}$): $f(-2, 0) = 4 + 0 + 4 = 8$.
  - **Caso 2 ($\lambda = 2$):** Sustituyendo en $(1)$: $x - 1 = 2x \implies x = -1$. En $(3)$: $1 + y^2 = 4 \implies y = \pm\sqrt{3}$.
    - $P_3 = (-1, \sqrt{3})$ y $P_4 = (-1, -\sqrt{3})$: $f(-1, \pm\sqrt{3}) = 1 + 6 + 2 = 9$.

- **Conclusión por Weierstrass:**
  - **Máximo absoluto $= 9$**, alcanzado en $(-1, \sqrt{3})$ y $(-1, -\sqrt{3})$.
  - **Mínimo absoluto $= 0$**, alcanzado en $(2, 0)$.
- **Bonus (clasificación local de $P_2(-2,0)$ por Hessiano orlado):**
  $\mathcal{L}_{xx} = 2 - 2\lambda$, $\mathcal{L}_{yy} = 4 - 2\lambda$, $\mathcal{L}_{xy} = 0$, $g_x = 2x$, $g_y = 2y$.
  En $P_2(-2,0)$ con $\lambda = \frac{3}{2}$: $\mathcal{L}_{xx} = -1$, $\mathcal{L}_{yy} = 1$, $g_x = -4$, $g_y = 0$:
  $$\bar{H} = \begin{vmatrix} 0 & -4 & 0 \\ -4 & -1 & 0 \\ 0 & 0 & 1 \end{vmatrix} = -(-4)(-4) = -16 < 0 \implies P_2(-2,0) \text{ es un mínimo local condicionado (no absoluto).}$$

---

### Ejercicio 6 (Lagrange sobre restricción NO compacta — Hessiano Orlado y 2.ª Diferencial)
Halle y clasifique los extremos de $f(x, y) = xy$ sujeto a la recta $2x + y = 8$.

**Resolución:**
$g(x,y) = 2x + y - 8 = 0$ no es acotada (no aplica Weierstrass), $\nabla g = (2, 1) \neq \vec{0}$ siempre.
Lagrangiana: $\mathcal{L}(x, y, \lambda) = xy - \lambda(2x + y - 8)$.
Sistema:
$$\begin{cases} y - 2\lambda = 0 \implies y = 2\lambda \\ x - \lambda = 0 \implies x = \lambda \\ 2x + y = 8 \implies 2\lambda + 2\lambda = 8 \implies \lambda = 2 \end{cases}$$
Único punto crítico: $P_0 = (2, 4)$ con $\lambda_0 = 2$ y $f(2, 4) = 8$.

**Clasificación (por dos métodos equivalentes):**
- $\mathcal{L}_{xx} = 0$, $\mathcal{L}_{yy} = 0$, $\mathcal{L}_{xy} = 1$, $g_x = 2$, $g_y = 1$.
- **Método 1 (Hessiano Orlado):**
  $$\bar{H}(P_0, \lambda_0) = \begin{vmatrix} 0 & 2 & 1 \\ 2 & 0 & 1 \\ 1 & 1 & 0 \end{vmatrix} = -2(0 - 1) + 1(2 - 0) = 2 + 2 = 4 > 0$$
  Como $\bar{H} > 0$, **$P_0 = (2, 4)$ es un máximo local condicionado** (de hecho absoluto).
- **Método 2 (2.ª diferencial restringida):**
  Condición tangente: $dg(P_0)(h, k) = 2h + k = 0 \implies k = -2h$ ($h \neq 0$).
  $$d^2\mathcal{L}(P_0, \lambda_0)(h, k) = 0\cdot h^2 + 2(1)hk + 0\cdot k^2 = 2h(-2h) = -4h^2 < 0 \quad \forall h \neq 0$$
  Confirmado: **máximo local condicionado** con valor $f(2, 4) = 8$.

---

### Ejercicio 7 (Distancia mínima a una curva — tema explícito de Semana 9)
Halle los puntos de la parábola $y^2 = 4x$ más cercanos al punto $A = (3, 0)$ y calcule la distancia mínima.

**Resolución:**
Minimizar la distancia $d(P, A) = \sqrt{(x - 3)^2 + y^2}$ equivale a minimizar la **distancia al cuadrado**:
$$f(x, y) = (x - 3)^2 + y^2 \qquad \text{sujeto a } \quad g(x, y) = y^2 - 4x = 0$$
Regularidad: $\nabla g(x,y) = (-4, 2y) \neq (0,0)$ en todo $\mathbb{R}^2$.
Lagrangiana: $\mathcal{L}(x, y, \lambda) = (x - 3)^2 + y^2 - \lambda(y^2 - 4x)$.
Sistema de Lagrange:
$$\begin{cases}
(1)\; 2(x - 3) + 4\lambda = 0 \implies x = 3 - 2\lambda \\
(2)\; 2y - 2\lambda y = 0 \implies 2y(1 - \lambda) = 0 \\
(3)\; y^2 = 4x
\end{cases}$$
Abrimos los dos casos de $(2)$:
- **Caso 1 ($y = 0$):** De $(3)$, $x = 0$; de $(1)$, $\lambda = \frac{3}{2}$. Punto $P_1 = (0, 0)$, con $f(0, 0) = 9$.
- **Caso 2 ($\lambda = 1$):** De $(1)$, $x = 3 - 2 = 1$; de $(3)$, $y^2 = 4 \implies y = \pm 2$. Puntos $P_2 = (1, 2)$ y $P_3 = (1, -2)$, con $f(1, \pm 2) = (1 - 3)^2 + 4 = 8$.

**Clasificación por Hessiano Orlado:**
$\mathcal{L}_{xx} = 2$, $\mathcal{L}_{yy} = 2 - 2\lambda$, $\mathcal{L}_{xy} = 0$, $g_x = -4$, $g_y = 2y$:
- En $P_1(0, 0)$ con $\lambda = \frac{3}{2}$: $\mathcal{L}_{yy} = -1$, $g_y = 0$:
  $$\bar{H} = \begin{vmatrix} 0 & -4 & 0 \\ -4 & 2 & 0 \\ 0 & 0 & -1 \end{vmatrix} = -(-4)(4) = 16 > 0 \implies \text{máximo local de la distancia sobre la curva.}$$
- En $P_2(1, 2)$ con $\lambda = 1$: $\mathcal{L}_{yy} = 0$, $g_y = 4$:
  $$\bar{H} = \begin{vmatrix} 0 & -4 & 4 \\ -4 & 2 & 0 \\ 4 & 0 & 0 \end{vmatrix} = 4\cdot (0 - 8) = -32 < 0 \implies \text{mínimo local (y análogamente } P_3(1, -2)\text{).}$$
Como para puntos sobre la parábola con $x \to +\infty$ se tiene $d^2 \to +\infty$, los mínimos locales son absolutos.
**Respuesta:** Los puntos más cercanos son **$(1, 2)$ y $(1, -2)$**, y la distancia mínima es **$d_{\min} = \sqrt{8} = 2\sqrt{2}$**.

---

### Ejercicio 8 (Optimización en $\mathbb{R}^3$ con Lagrange)
Una caja rectangular abierta por arriba (sin tapa) debe tener un volumen de $32\,\text{m}^3$. Determine las dimensiones $x, y, z > 0$ que minimizan el área de material necesaria para construirla.

**Resolución:**
- Función objetivo (base + 4 paredes laterales): $S(x, y, z) = xy + 2xz + 2yz$.
- Restricción: $g(x, y, z) = xyz - 32 = 0$ (con $x, y, z > 0$, donde $\nabla g = (yz, xz, xy) \neq \vec{0}$).
- Sistema de Lagrange ($\nabla S = \lambda \nabla g$):
  $$\begin{cases}
  (1)\; y + 2z = \lambda yz \\
  (2)\; x + 2z = \lambda xz \\
  (3)\; 2x + 2y = \lambda xy \\
  (4)\; xyz = 32
  \end{cases}$$
Multiplicando $(1)$ por $x$, $(2)$ por $y$, y $(3)$ por $z$ (todos positivos):
$$xy + 2xz = \lambda xyz, \qquad xy + 2yz = \lambda xyz, \qquad 2xz + 2yz = \lambda xyz$$
- Igualando las dos primeras: $xy + 2xz = xy + 2yz \implies 2z(x - y) = 0 \implies x = y$ (pues $z > 0$).
- Igualando la primera y la tercera: $xy + 2xz = 2xz + 2yz \implies y(x - 2z) = 0 \implies x = 2z \implies z = \frac{x}{2}$.
- Sustituyendo en $(4)$: $x \cdot x \cdot \frac{x}{2} = 32 \implies x^3 = 64 \implies x = 4$.

Luego $x = 4\,\text{m}$, $y = 4\,\text{m}$ y $z = 2\,\text{m}$ (con $\lambda = \frac{1}{2}$). Como $S \to +\infty$ si cualquiera de las dimensiones tiende a $0^+$ o a $+\infty$ manteniendo $xyz = 32$, el único punto crítico corresponde al **mínimo absoluto**, con superficie mínima $S(4, 4, 2) = 16 + 16 + 16 = 48\,\text{m}^2$.
