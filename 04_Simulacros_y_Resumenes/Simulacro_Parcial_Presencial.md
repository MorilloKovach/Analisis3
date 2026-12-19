# Simulacro de 2.ª Evaluación — Parcial Presencial (Semana 14)

**Asignatura:** 3639 — Análisis Matemático III (UNLaM — DIIT)  
**Unidades evaluadas (según programa oficial):** Unidades **1, 3, 5, 6 y 7**  
**Duración sugerida:** 2 horas 30 minutos *(hacelo con cronómetro y sin mirar apuntes)*  
**Escala:** 5 ejercicios × 2 puntos = **10 puntos** (Regulariza: $\ge 4$ | Promociona: $\ge 7$)

---

## Enunciados

### Ejercicio 1 — Unidades 1 y 3 (2 puntos)
**(a)** Determine analíticamente el dominio de $g(x,y) = \sqrt{9 - x^2 - y^2} + \ln(x + y)$, descríbalo geométricamente y clasifíquelo topológicamente (abierto, cerrado, acotado). *(0,75 pts)*  
**(b)** Sea $h(x, y) = f(xy,\; x^2 - 2y)$, donde $f \in C^1(\mathbb{R}^2)$ satisface $f(2, -3) = 4$ y $\nabla f(2, -3) = (5, -2)$. Halle $\nabla h(1, 2)$, la ecuación del plano tangente a la superficie $z = h(x, y)$ en $(1, 2, h(1, 2))$ y la derivada direccional $D_{\hat{u}} h(1, 2)$ en la dirección del vector $\vec{v} = (-4, 3)$. *(1,25 pts)*

### Ejercicio 2 — Unidades 3 y 5 (2 puntos)
**(a)** Halle el polinomio de Taylor de orden 2 de $f(x, y) = e^{x - y}(1 + 2y)$ centrado en $P_0 = (0, 0)$ y utilícelo para aproximar $f(0{,}1;\; -0{,}1)$. *(1 pt)*  
**(b)** Halle y clasifique todos los puntos críticos de $F(x, y) = x^3 - 3x + y^2 - 4y + 5$. *(1 pt)*

### Ejercicio 3 — Unidad 5: Extremos Condicionados (2 puntos)
Mediante Multiplicadores de Lagrange, determine los extremos absolutos de $f(x, y) = 2x + 3y$ sobre la elipse $x^2 + 4y^2 = 25$. Justifique la existencia de extremos absolutos y verifique la clasificación de los puntos críticos con el criterio del Hessiano orlado.

### Ejercicio 4 — Unidad 6: Ecuaciones Diferenciales (2 puntos)
**(a)** Resuelva el problema de valor inicial $(x - 1)\,y' + y = 2x - 2$, $y(2) = 5$, indicando explícitamente el intervalo maximal de definición de la solución. *(1 pt)*  
**(b)** Compruebe que la ecuación $(3x^2 y + e^x)\,dx + (x^3 + \cos y)\,dy = 0$ es total exacta y halle la solución particular que satisface $y(0) = \pi$. *(1 pt)*

### Ejercicio 5 — Unidad 7: Integrales Dobles (2 puntos)
**(a)** Invierta el orden de integración y calcule $\displaystyle \int_0^4 \int_{\sqrt{x}}^2 \frac{1}{y^3 + 1}\,dy\,dx$. *(1 pt)*  
**(b)** Plantee y calcule mediante una integral doble el volumen del sólido en el primer octante acotado superiormente por el cilindro parabólico $z = 4 - x^2$, inferiormente por $z = 0$ y lateralmente por los planos $x = 0$, $y = 0$ e $y = 2 - x$. *(1 pt)*

---
---

## Resolución Oficial y Criterios de Corrección

> ⚠️ **No mires esta sección hasta terminar tu intento con cronómetro.**

---

### Solución Ejercicio 1
**(a)** Condiciones de dominio:
- $9 - x^2 - y^2 \ge 0 \iff x^2 + y^2 \le 9$ (disco cerrado de centro $(0,0)$ y radio $3$).
- $x + y > 0 \iff y > -x$ (semiplano abierto estrictamente arriba de la recta $y = -x$).
- **Dominio:** $D_g = \{(x,y) \in \mathbb{R}^2 : x^2 + y^2 \le 9 \;\wedge\; x + y > 0\}$ (semidisco superior derecho: arco circular con borde **continuo**, diámetro $y = -x$ con borde **punteado**).
- **Topología:** **Acotado** (contenido en $B((0,0), 4)$), **ni abierto** (contiene puntos frontera sobre $x^2+y^2=9$, ej. $(3,0)$) **ni cerrado** (no contiene los puntos frontera sobre el diámetro $y = -x$, ej. $(0,0)$).

**(b)** Definimos $\vec{T}(x,y) = (u, v) = (xy,\; x^2 - 2y)$, con $h = f \circ \vec{T}$.
- En $(x_0, y_0) = (1, 2)$: $\vec{T}(1, 2) = (1\cdot 2,\; 1^2 - 4) = (2, -3)$, por lo tanto $h(1, 2) = f(2, -3) = 4$.
- Como $f \in C^1$ y $\vec{T} \in C^\infty$, $h \in C^1(\mathbb{R}^2)$ (diferenciable en $(1,2)$).
- Matriz Jacobiana de $\vec{T}$:
  $$D\vec{T}(x,y) = \begin{pmatrix} y & x \\ 2x & -2 \end{pmatrix} \implies D\vec{T}(1, 2) = \begin{pmatrix} 2 & 1 \\ 2 & -2 \end{pmatrix}$$
- Por Regla de la Cadena:
  $$Dh(1, 2) = Df(2, -3)\cdot D\vec{T}(1, 2) = \begin{pmatrix} 5 & -2 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 2 & -2 \end{pmatrix} = \begin{pmatrix} 6 & 9 \end{pmatrix} \implies \nabla h(1, 2) = (6, 9)$$
- **Plano tangente** en $(1, 2, 4)$:
  $$z = 4 + 6(x - 1) + 9(y - 2) \iff 6x + 9y - z = 20$$
- **Derivada direccional:** $\|\vec{v}\| = \sqrt{(-4)^2 + 3^2} = 5 \implies \hat{u} = \left(-\frac{4}{5},\; \frac{3}{5}\right)$:
  $$D_{\hat{u}} h(1, 2) = \nabla h(1, 2)\cdot \hat{u} = 6\left(-\frac{4}{5}\right) + 9\left(\frac{3}{5}\right) = \frac{3}{5}$$

---

### Solución Ejercicio 2
**(a)** $f(x, y) = e^{x - y}(1 + 2y) \in C^\infty(\mathbb{R}^2)$. Evaluamos en $P_0 = (0, 0)$:
- $f(0,0) = 1$.
- $f_x = e^{x-y}(1 + 2y) \implies f_x(0,0) = 1$.
- $f_y = -e^{x-y}(1 + 2y) + 2e^{x-y} = e^{x-y}(1 - 2y) \implies f_y(0,0) = 1$.
- $f_{xx} = e^{x-y}(1 + 2y) \implies f_{xx}(0,0) = 1$.
- $f_{xy} = e^{x-y}(1 - 2y) \implies f_{xy}(0,0) = 1$.
- $f_{yy} = -e^{x-y}(1 - 2y) - 2e^{x-y} = e^{x-y}(2y - 3) \implies f_{yy}(0,0) = -3$.
- **Polinomio de Taylor de orden 2:**
  $$P_2(x, y) = 1 + x + y + \frac{1}{2}\big(x^2 + 2xy - 3y^2\big) = 1 + x + y + \frac{1}{2}x^2 + xy - \frac{3}{2}y^2$$
- **Aproximación** en $(0{,}1;\; -0{,}1)$:
  $$f(0{,}1;\; -0{,}1) \approx 1 + 0{,}1 - 0{,}1 + \frac{1}{2}(0{,}01) + (0{,}1)(-0{,}1) - \frac{3}{2}(0{,}01) = 1 + 0{,}005 - 0{,}01 - 0{,}015 = 0{,}98$$

**(b)** Puntos críticos de $F(x, y) = x^3 - 3x + y^2 - 4y + 5$:
$$\begin{cases} F_x = 3x^2 - 3 = 0 \implies x = \pm 1 \\ F_y = 2y - 4 = 0 \implies y = 2 \end{cases}$$
Puntos críticos: $P_1 = (1, 2)$ y $P_2 = (-1, 2)$.
Hessiano: $F_{xx} = 6x$, $F_{yy} = 2$, $F_{xy} = 0 \implies H(x,y) = 12x$.
- En $P_1(1, 2)$: $H = 12 > 0$ y $F_{xx} = 6 > 0 \implies$ **mínimo local estricto**, $F(1, 2) = -1$.
- En $P_2(-1, 2)$: $H = -12 < 0 \implies$ **punto de ensilladura**, $F(-1, 2) = 3$.

---

### Solución Ejercicio 3
Sea $g(x, y) = x^2 + 4y^2 - 25 = 0$.
- **Existencia de extremos absolutos:** $f$ es continua y la elipse $S = \{g = 0\}$ es **cerrada y acotada (compacta)** $\implies$ por Weierstrass, $f$ alcanza máximo y mínimo absolutos en $S$.
- **Regularidad:** $\nabla g = (2x, 8y) = (0,0)$ solo en $(0,0) \notin S$.
- **Lagrangiana:** $\mathcal{L}(x,y,\lambda) = 2x + 3y - \lambda(x^2 + 4y^2 - 25)$.
  $$\begin{cases} 2 - 2\lambda x = 0 \implies \lambda \neq 0,\; x = \dfrac{1}{\lambda} \\ 3 - 8\lambda y = 0 \implies y = \dfrac{3}{8\lambda} \\ x^2 + 4y^2 = 25 \end{cases}$$
  Sustituyendo en la elipse:
  $$\frac{1}{\lambda^2} + 4\cdot \frac{9}{64\lambda^2} = 25 \implies \frac{16 + 9}{16\lambda^2} = 25 \implies \frac{25}{16\lambda^2} = 25 \implies \lambda^2 = \frac{1}{16} \implies \lambda = \pm \frac{1}{4}$$
- **Puntos críticos:**
  - Con $\lambda = \frac{1}{4}$: $P_1 = \left(4,\; \frac{3}{2}\right)$, $f(P_1) = 8 + \frac{9}{2} = \frac{25}{2} = 12{,}5$.
  - Con $\lambda = -\frac{1}{4}$: $P_2 = \left(-4,\; -\frac{3}{2}\right)$, $f(P_2) = -8 - \frac{9}{2} = -\frac{25}{2} = -12{,}5$.
- **Verificación por Hessiano orlado:** $\mathcal{L}_{xx} = -2\lambda$, $\mathcal{L}_{yy} = -8\lambda$, $\mathcal{L}_{xy} = 0$, $g_x = 2x$, $g_y = 8y$:
  $$\bar{H} = \begin{vmatrix} 0 & 2x & 8y \\ 2x & -2\lambda & 0 \\ 8y & 0 & -8\lambda \end{vmatrix} = 32\lambda(x^2 + 4y^2) = 800\lambda$$
  - En $P_1(4, \frac{3}{2})$ ($\lambda = \frac{1}{4}$): $\bar{H} = +200 > 0 \implies$ **máximo absoluto** ($f_{\max} = \frac{25}{2}$).
  - En $P_2(-4, -\frac{3}{2})$ ($\lambda = -\frac{1}{4}$): $\bar{H} = -200 < 0 \implies$ **mínimo absoluto** ($f_{\min} = -\frac{25}{2}$).

---

### Solución Ejercicio 4
**(a)** Para $x \neq 1$, llevamos a forma normal dividiendo por $(x - 1)$:
$$y' + \frac{1}{x - 1}\,y = 2$$
Los coeficientes $P(x) = \frac{1}{x-1}$ y $Q(x) = 2$ son continuos en $(-\infty, 1)$ y $(1, +\infty)$. Como $x_0 = 2 \in (1, +\infty)$, el **intervalo maximal** es **$I = (1, +\infty)$**.
- Factor integrante en $(1, +\infty)$: $\mu(x) = e^{\int \frac{1}{x-1}\,dx} = e^{\ln(x-1)} = x - 1$.
- $\frac{d}{dx}\big[(x - 1)y\big] = 2(x - 1) \implies (x - 1)y = (x - 1)^2 + C \implies y(x) = (x - 1) + \dfrac{C}{x - 1}$.
- Condición inicial $y(2) = 5$: $5 = 1 + \frac{C}{1} \implies C = 4$.
- **Respuesta:** $y(x) = x - 1 + \dfrac{4}{x - 1}$, definida en **$I = (1, +\infty)$**.

**(b)** $M(x,y) = 3x^2 y + e^x$, $N(x,y) = x^3 + \cos y$ ($C^\infty$ en $\mathbb{R}^2$, simplemente conexo).
- $M_y = 3x^2 = N_x \implies$ **es total exacta**.
- $U(x,y) = \int (3x^2 y + e^x)\,dx + g(y) = x^3 y + e^x + g(y)$.
- $U_y = x^3 + g'(y) = x^3 + \cos y \implies g'(y) = \cos y \implies g(y) = \operatorname{sen} y$.
- Solución general: $x^3 y + e^x + \operatorname{sen} y = C$.
- Con $y(0) = \pi$: $0 + e^0 + \operatorname{sen}\pi = 1 = C$.
- **Respuesta:** $x^3 y + e^x + \operatorname{sen} y = 1$.

---

### Solución Ejercicio 5
**(a)** Desigualdades originales: $0 \le x \le 4$ y $\sqrt{x} \le y \le 2$ (región entre $x = 0$, $y = 2$ y la parábola $x = y^2$, vértices $(0,0)$, $(0,2)$ y $(4,2)$).
- Invirtiendo a Tipo II ($dx\,dy$): $0 \le y \le 2$ y $0 \le x \le y^2$:
  $$\int_0^2 \int_0^{y^2} \frac{1}{y^3 + 1}\,dx\,dy = \int_0^2 \frac{y^2}{y^3 + 1}\,dy$$
  Sustitución $u = y^3 + 1$, $du = 3y^2\,dy$:
  $$= \left[\frac{1}{3}\ln(y^3 + 1)\right]_0^2 = \frac{1}{3}\ln(9) - \frac{1}{3}\ln(1) = \frac{2}{3}\ln 3$$

**(b)** Proyección en el plano $xy$: triángulo $D = \{(x,y) : 0 \le x \le 2,\; 0 \le y \le 2 - x\}$. Sobre $D$, el techo cumple $z = 4 - x^2 \ge 0$.
$$V = \int_0^2 \int_0^{2 - x} (4 - x^2)\,dy\,dx = \int_0^2 (4 - x^2)(2 - x)\,dx = \int_0^2 (8 - 4x - 2x^2 + x^3)\,dx$$
$$V = \left[8x - 2x^2 - \frac{2}{3}x^3 + \frac{x^4}{4}\right]_0^2 = 16 - 8 - \frac{16}{3} + 4 = 12 - \frac{16}{3} = \frac{20}{3}$$
