# Práctica Resuelta 2 — Unidad 4: Funciones Implícitas y Guía para el TP Evaluable / Coloquio

> **Por qué este archivo es especial:** En AM3 (3639) UNLaM, la **1.ª Evaluación** es un **Trabajo Práctico Evaluable sobre Función Implícita** (entregado en Semana 10, defendido en **Coloquio oral** en Semana 15). El programa exige *"un desarrollo ordenado que va desde el caso de funciones de una variable hasta funciones de varias variables"*.
>
> Acá tenés: (1) la estructura ideal para redactar un TP de nota 10, (2) 7 ejercicios resueltos en progresión exacta de complejidad, y (3) cómo responder las preguntas típicas del Coloquio.

---

## Parte I — Estructura recomendada para tu TP Evaluable (para apuntar a $\ge 7$)

Cuando redactes el informe del TP, respetá esta progresión lógica y no saltees justificaciones:

1. **Introducción motivadora:** ¿Por qué estudiar funciones implícitas? Diferencia entre forma explícita $y=f(x)$ y forma implícita $F(x,y)=0$, ejemplos de ecuaciones despejables (circunferencia: problema de unicidad global vs. local) y no despejables ($y^5 + xy + \operatorname{sen} y = 0$).
2. **Caso 1 — Una ecuación, una variable independiente ($F(x,y)=0 \implies y=\varphi(x)$):**
   - Enunciado formal completo del TFI (las 3 hipótesis: pertenencia, $C^1$, $F_y(P_0)\neq 0$; y las 3 tesis: existencia local, unicidad local, clase $C^1$ con fórmula de derivada).
   - Deducción de $\varphi'(x) = -F_x / F_y$ por Regla de la Cadena.
   - Análisis de qué pasa cuando falla $F_y(P_0) = 0$ (condición suficiente, no necesaria: comparar $x^2+y^2-4=0$ en $(2,0)$ con $(y-x)^3=0$ en $(0,0)$).
   - Cálculo de derivada segunda $y''(x)$ y recta tangente/normal a la curva.
3. **Caso 2 — Una ecuación, varias variables independientes ($F(x,y,z)=0 \implies z=\varphi(x,y)$):**
   - Enunciado formal del TFI en $\mathbb{R}^3$ (hipótesis $F_z(P_0)\neq 0$).
   - Deducción de $\varphi_x = -F_x/F_z$ y $\varphi_y = -F_y/F_z$.
   - Derivada direccional $D_{\hat{u}} \varphi(x_0, y_0)$ (¡justificando explícitamente que vale $\nabla \varphi \cdot \hat{u}$ porque el TFI garantiza $\varphi \in C^1 \implies$ diferenciable!).
   - Plano tangente $\nabla F(P_0)\cdot(X-P_0)=0$ y recta normal a la superficie implícita.
   - Derivadas parciales de segundo orden ($\varphi_{xx}, \varphi_{xy}, \varphi_{yy}$).
4. **Caso 3 — Sistemas de ecuaciones (Funciones implícitas vectoriales):**
   - **Curvas implícitas en $\mathbb{R}^3$:** $\begin{cases} F(x,y,z)=0 \\ G(x,y,z)=0 \end{cases} \implies (y(x), z(x))$. Papel del determinante Jacobiano $\frac{\partial(F,G)}{\partial(y,z)} \neq 0$, derivadas $y', z'$ por sistema lineal / Cramer, y equivalencia con el vector tangente $\nabla F \times \nabla G$. Recta tangente y plano normal a la curva.
   - **Sistemas generales en $\mathbb{R}^4$:** $\begin{cases} F(x,y,u,v)=0 \\ G(x,y,u,v)=0 \end{cases} \implies (u(x,y), v(x,y))$. Condición $\frac{\partial(F,G)}{\partial(u,v)} \neq 0$, cálculo de $u_x, v_x, u_y, v_y$, derivadas direccionales de $u$ y $v$, y forma matricial $D_{\vec{x}}\vec{\varphi} = -(D_{\vec{y}}\vec{F})^{-1} D_{\vec{x}}\vec{F}$.
5. **Checklist anti-observaciones antes de entregar el TP:**
   - ¿Verificaste $F(P_0) = 0$ en cada ejercicio? *(¡Cuidado si el punto ni siquiera pertenece a la ecuación!)*
   - ¿Indicaste explícitamente que $F \in C^1$ en un abierto que contiene a $P_0$?
   - ¿Aclaraste que la existencia y unicidad son **locales** (en un entorno de $P_0$)?
   - ¿Evaluaste correctamente en $P_0$ después de derivar (no antes)?

---

## Parte II — Ejercicios Resueltos Progresivos (de 1 variable a sistemas)

### Ejercicio 1 (Caso 1 variable: $F(x,y)=0$, derivadas $1.\text{ª}$ y $2.\text{ª}$, tangente)
Dada la ecuación $x^3 + y^3 - 3xy - 3 = 0$ y el punto $P_0 = (1, 2)$:  
**(a)** Verifique que la ecuación define implícitamente una única función $y = \varphi(x)$ de clase $C^1$ en un entorno de $x_0 = 1$ con $\varphi(1) = 2$.  
**(b)** Calcule $\varphi'(1)$, $\varphi''(1)$ y halle la recta tangente a la curva en $P_0$.

**Resolución:**
- **(a)** Definimos $F(x, y) = x^3 + y^3 - 3xy - 3$. Comprobamos las 3 hipótesis del TFI en $P_0 = (1, 2)$:
  1. **Pertenencia:** $F(1, 2) = 1^3 + 2^3 - 3(1)(2) - 3 = 1 + 8 - 6 - 3 = 0$. ✓
  2. **Clase $C^1$:** $F$ es un polinomio, luego $F \in C^\infty(\mathbb{R}^2)$ (en particular $C^1$ en un abierto que contiene a $(1,2)$). ✓
  3. **Derivada respecto de la variable a despejar ($y$) no nula:**
     $$F_x(x,y) = 3x^2 - 3y, \qquad F_y(x,y) = 3y^2 - 3x$$
     Evaluando en $(1, 2)$: $F_x(1,2) = 3(1) - 3(2) = -3$ y $F_y(1,2) = 3(4) - 3(1) = 9 \neq 0$. ✓
  Por el Teorema de la Función Implícita, existe una única $y = \varphi(x) \in C^1$ en un entorno de $x_0 = 1$ con $\varphi(1) = 2$.
- **(b)** Derivada primera:
  $$\varphi'(1) = -\frac{F_x(1,2)}{F_y(1,2)} = -\frac{-3}{9} = \frac{1}{3}$$
  Para la derivada segunda, partimos de la identidad $F_x + F_y y' = 0 \iff 3x^2 - 3y + (3y^2 - 3x)y' = 0$. Dividiendo por $3$:
  $$x^2 - y + (y^2 - x)y' = 0$$
  Derivamos ambos miembros respecto de $x$ (recordando que $y = \varphi(x)$ y $y' = \varphi'(x)$ dependen de $x$):
  $$2x - y' + (2y\,y' - 1)y' + (y^2 - x)y'' = 0$$
  Evaluamos en $x = 1$, $y = 2$, $y' = \frac{1}{3}$:
  $$2(1) - \frac{1}{3} + \left(4\cdot \frac{1}{3} - 1\right)\frac{1}{3} + (4 - 1)y''(1) = 0$$
  $$\frac{5}{3} + \frac{1}{9} + 3y''(1) = 0 \implies \frac{16}{9} + 3y''(1) = 0 \implies \varphi''(1) = -\frac{16}{27}$$
  **Recta tangente** en $(1, 2)$:
  $$y - 2 = \frac{1}{3}(x - 1) \iff y = \frac{1}{3}x + \frac{5}{3}$$

---

### Ejercicio 2 (Análisis conceptual de $F_y(P_0) = 0$ — clásico de Coloquio)
Analice si el TFI aplica para despejar $y = \varphi(x)$ en los siguientes casos y concluya qué ocurre realmente en un entorno del punto:  
**(a)** $F(x, y) = x^2 + y^2 - 4 = 0$ en $P_1 = (2, 0)$ y en $P_2 = (0, 2)$.  
**(b)** $G(x, y) = (y - x)^3 = 0$ en $P_0 = (0, 0)$.

**Resolución:**
- **(a)** $F \in C^\infty(\mathbb{R}^2)$, $F_x = 2x$, $F_y = 2y$.
  - En $P_2 = (0, 2)$: $F(0,2) = 0$ y $F_y(0,2) = 4 \neq 0 \implies$ el TFI **sí garantiza** $y = \varphi(x) = +\sqrt{4-x^2}$ única y $C^1$ en un entorno de $x=0$, con $\varphi'(0) = 0$.
  - En $P_1 = (2, 0)$: $F(2,0) = 0$ pero $F_y(2,0) = 0 \implies$ el TFI **no aplica** para $y(x)$. Efectivamente, para $x < 2$ hay **dos** valores $y = \pm\sqrt{4-x^2}$ cerca de $0$ y para $x > 2$ no hay **ninguno**: no existe función $y = \varphi(x)$ en ningún entorno abierto de $x=2$. *(En cambio, como $F_x(2,0) = 4 \neq 0$, el TFI sí garantiza despejar $x = \psi(y) = \sqrt{4 - y^2}$ en un entorno de $y = 0$).*
- **(b)** $G(0,0) = 0$, $G \in C^\infty$, $G_y(x,y) = 3(y-x)^2 \implies G_y(0,0) = 0$. El TFI **no aplica**. Sin embargo, $(y-x)^3 = 0 \iff y = x$, que **sí** define una única función $C^\infty$ globalmente. Esto demuestra que las hipótesis del TFI son **suficientes, no necesarias**.

---

### Ejercicio 3 (Una ecuación en 3 variables: $F(x,y,z)=0$, derivadas parciales, direccional, segunda y plano tangente)
Considere $F(x, y, z) = x e^z + y z^2 + x^2 y - 3 = 0$ cerca de $P_0 = (1, 2, 0)$.  
**(a)** Demuestre que existe una única función $z = \varphi(x,y) \in C^1$ en un entorno de $(1,2)$ con $\varphi(1,2) = 0$.  
**(b)** Calcule $\nabla \varphi(1, 2)$, la derivada direccional $D_{\hat{u}} \varphi(1, 2)$ en dirección de $\vec{v} = (3, -4)$, y la derivada segunda $\varphi_{xx}(1, 2)$.  
**(c)** Halle el plano tangente y la recta normal a la superficie $F(x,y,z)=0$ en $P_0$.

**Resolución:**
- **(a)** Hipótesis del TFI en $P_0 = (1, 2, 0)$:
  1. $F(1, 2, 0) = 1\cdot e^0 + 2(0)^2 + (1)^2(2) - 3 = 1 + 0 + 2 - 3 = 0$. ✓
  2. $F \in C^\infty(\mathbb{R}^3)$ por ser combinación de polinomios y exponenciales. ✓
  3. Derivadas parciales de $F$:
     $$F_x = e^z + 2xy, \qquad F_y = z^2 + x^2, \qquad F_z = x e^z + 2yz$$
     En $P_0 = (1, 2, 0)$: $F_x(P_0) = 1 + 4 = 5$, $F_y(P_0) = 0 + 1 = 1$, $F_z(P_0) = 1 + 0 = 1 \neq 0$. ✓
  Luego por TFI, existe una única $z = \varphi(x, y) \in C^1$ en un entorno abierto $V$ de $(1,2)$ con $\varphi(1,2) = 0$.
- **(b)** Primeras derivadas parciales de $\varphi$:
  $$\varphi_x(1,2) = -\frac{F_x(P_0)}{F_z(P_0)} = -\frac{5}{1} = -5, \qquad \varphi_y(1,2) = -\frac{F_y(P_0)}{F_z(P_0)} = -\frac{1}{1} = -1$$
  Luego $\nabla \varphi(1, 2) = (-5, -1)$.
  - **Derivada direccional:** Como $\varphi \in C^1(V)$, $\varphi$ es **diferenciable** en $(1,2)$. Normalizando $\vec{v} = (3, -4)$: $\|\vec{v}\| = 5 \implies \hat{u} = \left(\frac{3}{5}, -\frac{4}{5}\right)$.
    $$D_{\hat{u}} \varphi(1,2) = \nabla \varphi(1,2)\cdot \hat{u} = (-5)\left(\frac{3}{5}\right) + (-1)\left(-\frac{4}{5}\right) = -3 + \frac{4}{5} = -\frac{11}{5}$$
  - **Derivada segunda $\varphi_{xx}(1,2)$:** Partimos de $F_x(x,y,z) + F_z(x,y,z)\,z_x = 0$:
    $$(e^z + 2xy) + (x e^z + 2yz)\,z_x = 0$$
    Derivamos respecto de $x$ (con $y$ constante, recordando que $z$ y $z_x$ dependen de $x$):
    $$(e^z z_x + 2y) + (e^z + x e^z z_x + 2y z_x)\,z_x + (x e^z + 2yz)\,z_{xx} = 0$$
    Evaluamos en $x = 1, y = 2, z = 0, z_x = -5$:
    $$(-5 + 4) + \big(1 + (-5) + 4(-5)\big)(-5) + (1)\,z_{xx}(1,2) = 0$$
    $$-1 + (-24)(-5) + z_{xx}(1,2) = 0 \implies -1 + 120 + z_{xx}(1,2) = 0 \implies \varphi_{xx}(1, 2) = -119$$
- **(c)** Como $\nabla F(1, 2, 0) = (5, 1, 1) \neq \vec{0}$:
  - **Plano tangente:** $5(x - 1) + 1(y - 2) + 1(z - 0) = 0 \iff 5x + y + z = 7$.
  - **Recta normal:** $(x, y, z) = (1, 2, 0) + \lambda\,(5, 1, 1)$, $\lambda \in \mathbb{R}$.

---

### Ejercicio 4 (Curva implícita en $\mathbb{R}^3$: sistema de 2 ecuaciones, recta tangente y plano normal)
Dada la curva $\mathcal{C}$ definida por la intersección de la esfera y el plano:
$$\begin{cases} F(x, y, z) = x^2 + y^2 + z^2 - 6 = 0 \\ G(x, y, z) = x + y - z - 2 = 0 \end{cases}$$
en el punto $P_0 = (1, 2, 1)$:  
**(a)** Justifique que el sistema define implícitamente $y = y(x)$ y $z = z(x)$ de clase $C^1$ cerca de $x_0 = 1$, y calcule $y'(1)$ y $z'(1)$.  
**(b)** Halle la recta tangente y el plano normal a $\mathcal{C}$ en $P_0$ verificando con el producto vectorial $\nabla F(P_0) \times \nabla G(P_0)$.

**Resolución:**
- **(a)** Hipótesis del TFI para sistemas en $P_0 = (1, 2, 1)$:
  1. $F(1,2,1) = 1 + 4 + 1 - 6 = 0$ y $G(1,2,1) = 1 + 2 - 1 - 2 = 0$. ✓
  2. $F, G \in C^\infty(\mathbb{R}^3)$. ✓
  3. Gradientes en $P_0$: $\nabla F(1,2,1) = (2x, 2y, 2z)\big|_{P_0} = (2, 4, 2)$ y $\nabla G(1,2,1) = (1, 1, -1)$.
     Determinante Jacobiano respecto de las dependientes $(y, z)$:
     $$\frac{\partial(F, G)}{\partial(y, z)}\bigg|_{P_0} = \begin{vmatrix} F_y & F_z \\ G_y & G_z \end{vmatrix}_{P_0} = \begin{vmatrix} 4 & 2 \\ 1 & -1 \end{vmatrix} = -4 - 2 = -6 \neq 0 \quad \checkmark$$
  Por el TFI, existen únicas $y = y(x)$ y $z = z(x)$ de clase $C^1$ en un entorno de $x_0 = 1$ con $y(1) = 2$, $z(1) = 1$.
  Derivando ambas ecuaciones respecto de $x$ y evaluando en $P_0$:
  $$\begin{cases} 2 + 4y'(1) + 2z'(1) = 0 \\ 1 + y'(1) - z'(1) = 0 \end{cases}$$
  De la segunda, $z'(1) = 1 + y'(1)$. Sustituyendo en la primera:
  $$2 + 4y'(1) + 2\big(1 + y'(1)\big) = 0 \implies 4 + 6y'(1) = 0 \implies y'(1) = -\frac{2}{3}, \qquad z'(1) = \frac{1}{3}$$
- **(b)** Con las derivadas implícitas, el vector tangente es $\vec{v}_1 = (1,\; y'(1),\; z'(1)) = \left(1, -\frac{2}{3}, \frac{1}{3}\right)$. Multiplicando por $3$ obtenemos el vector paralelo entero $\vec{v}_T = (3, -2, 1)$.
  - **Verificación por producto vectorial:**
    $$\nabla F(P_0) \times \nabla G(P_0) = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 4 & 2 \\ 1 & 1 & -1 \end{vmatrix} = (-4 - 2,\; 2 - (-2),\; 2 - 4) = (-6,\; 4,\; -2) = -2\,(3, -2, 1) \quad \checkmark$$
  - **Recta tangente a $\mathcal{C}$ en $P_0$:** $(x, y, z) = (1, 2, 1) + \lambda\,(3, -2, 1)$, $\lambda \in \mathbb{R}$.
  - **Plano normal a $\mathcal{C}$ en $P_0$:** $3(x - 1) - 2(y - 2) + 1(z - 1) = 0 \iff 3x - 2y + z = 0$.

---

### Ejercicio 5 (Sistema de 2 ecuaciones con 4 variables y derivadas direccionales)
Dado el sistema:
$$\begin{cases} F(x, y, u, v) = x u + y v^2 - 3 = 0 \\ G(x, y, u, v) = u^2 - v + 2x - y = 0 \end{cases}$$
en $P_0 = (x_0, y_0, u_0, v_0) = (1, 2, 1, 1)$:  
**(a)** Verifique que el sistema define localmente $u = u(x,y)$ y $v = v(x,y)$ de clase $C^1$ cerca de $(1,2)$.  
**(b)** Calcule las matrices/gradientes $\nabla u(1,2)$ y $\nabla v(1,2)$, y las derivadas direccionales de $u$ y $v$ en $(1,2)$ en dirección de $\vec{w} = (3, 4)$.

**Resolución:**
- **(a)** Comprobación en $P_0 = (1, 2, 1, 1)$:
  1. $F(1,2,1,1) = 1(1) + 2(1)^2 - 3 = 0$; $G(1,2,1,1) = 1^2 - 1 + 2(1) - 2 = 0$. ✓
  2. $F, G \in C^\infty(\mathbb{R}^4)$. ✓
  3. Derivadas parciales evaluadas en $P_0$:
     - $F_x = u = 1$, $F_y = v^2 = 1$, $F_u = x = 1$, $F_v = 2yv = 4$.
     - $G_x = 2$, $G_y = -1$, $G_u = 2u = 2$, $G_v = -1$.
     Determinante Jacobiano respecto de $(u, v)$:
     $$\frac{\partial(F, G)}{\partial(u, v)}\bigg|_{P_0} = \begin{vmatrix} 1 & 4 \\ 2 & -1 \end{vmatrix} = -1 - 8 = -9 \neq 0 \quad \checkmark$$
  Por el TFI, existen únicas $u(x,y), v(x,y) \in C^1$ cerca de $(1,2)$ con $u(1,2) = 1$, $v(1,2) = 1$.
- **(b)** Derivamos el sistema respecto de $x$ (con $y$ fija) y evaluamos en $P_0$:
  $$\begin{cases} 1 + 1\cdot u_x + 4\cdot v_x = 0 \\ 2 + 2\cdot u_x - 1\cdot v_x = 0 \end{cases} \implies v_x = 2u_x + 2 \implies 1 + u_x + 4(2u_x + 2) = 0 \implies 9u_x = -9$$
  Luego $u_x(1,2) = -1$ y $v_x(1,2) = 0$.
  Derivamos el sistema respecto de $y$ (con $x$ fija) y evaluamos en $P_0$:
  $$\begin{cases} 1 + 1\cdot u_y + 4\cdot v_y = 0 \\ -1 + 2\cdot u_y - 1\cdot v_y = 0 \end{cases} \implies v_y = 2u_y - 1 \implies 1 + u_y + 4(2u_y - 1) = 0 \implies 9u_y = 3$$
  Luego $u_y(1,2) = \frac{1}{3}$ y $v_y(1,2) = -\frac{1}{3}$.
  Por lo tanto:
  $$\nabla u(1,2) = \left(-1,\; \frac{1}{3}\right), \qquad \nabla v(1,2) = \left(0,\; -\frac{1}{3}\right)$$
  Normalizando $\vec{w} = (3, 4)$: $\hat{w} = \left(\frac{3}{5}, \frac{4}{5}\right)$. Como $u, v \in C^1$, son diferenciables:
  $$D_{\hat{w}} u(1,2) = (-1)\frac{3}{5} + \frac{1}{3}\cdot\frac{4}{5} = -\frac{9}{15} + \frac{4}{15} = -\frac{1}{3}$$
  $$D_{\hat{w}} v(1,2) = 0\cdot\frac{3}{5} + \left(-\frac{1}{3}\right)\frac{4}{5} = -\frac{4}{15}$$

---

### Ejercicio 6 (Implícita con función abstracta $g$ + Regla de la Cadena — nivel exigente)
Sea $g \in C^1(\mathbb{R}^2)$ tal que $g(2, -1) = 0$ y $\nabla g(2, -1) = (3, 4)$.  
Demuestre que la ecuación $g(x + z,\; y - 2z) = 0$ define implícitamente una función $z = \varphi(x, y)$ de clase $C^1$ en un entorno de $(1, 1)$ con $\varphi(1, 1) = 1$, halle el plano tangente a $z = \varphi(x, y)$ en $(1, 1, 1)$ y la dirección de máximo crecimiento de $\varphi$ en $(1, 1)$.

**Resolución:**
Definimos $F(x, y, z) = g(u, v)$ con $u = x + z$ y $v = y - 2z$. En $P_0 = (1, 1, 1)$ se tiene $(u_0, v_0) = (1+1,\; 1-2) = (2, -1)$.
1. $F(1, 1, 1) = g(2, -1) = 0$. ✓
2. $F$ es composición de $g \in C^1$ con funciones lineales $C^\infty$, luego $F \in C^1(\mathbb{R}^3)$. ✓
3. Por Regla de la Cadena:
   - $F_x = g_u\cdot 1 + g_v\cdot 0 = g_u \implies F_x(P_0) = g_u(2, -1) = 3$.
   - $F_y = g_u\cdot 0 + g_v\cdot 1 = g_v \implies F_y(P_0) = g_v(2, -1) = 4$.
   - $F_z = g_u\cdot 1 + g_v\cdot (-2) = g_u - 2g_v \implies F_z(P_0) = 3 - 2(4) = -5 \neq 0$. ✓
4. Por TFI existe única $z = \varphi(x, y) \in C^1$ cerca de $(1,1)$ con $\varphi(1,1) = 1$ y:
   $$\varphi_x(1,1) = -\frac{3}{-5} = \frac{3}{5}, \qquad \varphi_y(1,1) = -\frac{4}{-5} = \frac{4}{5} \implies \nabla \varphi(1,1) = \left(\frac{3}{5},\; \frac{4}{5}\right)$$
5. **Plano tangente** en $(1, 1, 1)$:
   $$z = 1 + \frac{3}{5}(x - 1) + \frac{4}{5}(y - 1) \iff 3x + 4y - 5z = 2$$
6. **Máximo crecimiento de $\varphi$ en $(1,1)$:** como $\|\nabla \varphi(1,1)\| = \sqrt{\frac{9}{25} + \frac{16}{25}} = 1$, la dirección unitaria de máximo crecimiento es $\hat{u}_{\max} = \left(\frac{3}{5}, \frac{4}{5}\right)$ con tasa máxima igual a **$1$**.

---

### Ejercicio 7 (Elegir qué variables pueden despejarse en un sistema)
Dado el sistema $\begin{cases} F(x,y,z) = x^2 + y^2 - z = 0 \\ G(x,y,z) = x + y - 2 = 0 \end{cases}$ en $P_0 = (1, 1, 2)$, analice para cuáles variables independientes ($x$, $y$ o $z$) el TFI garantiza despejar las otras dos.

**Resolución:**
$F(1,1,2) = 0$, $G(1,1,2) = 0$, $F,G \in C^\infty$. Calculamos los gradientes en $P_0$:
$$\nabla F(1,1,2) = (2, 2, -1), \qquad \nabla G(1,1,2) = (1, 1, 0)$$
Calculamos los 3 determinantes Jacobianos $2\times 2$:
1. Despejar $(y, z)$ en función de $x$: $\frac{\partial(F,G)}{\partial(y,z)} = \begin{vmatrix} 2 & -1 \\ 1 & 0 \end{vmatrix} = 1 \neq 0 \implies$ **SÍ garantiza $(y(x), z(x))$**.
2. Despejar $(x, z)$ en función de $y$: $\frac{\partial(F,G)}{\partial(x,z)} = \begin{vmatrix} 2 & -1 \\ 1 & 0 \end{vmatrix} = 1 \neq 0 \implies$ **SÍ garantiza $(x(y), z(y))$**.
3. Despejar $(x, y)$ en función de $z$: $\frac{\partial(F,G)}{\partial(x,y)} = \begin{vmatrix} 2 & 2 \\ 1 & 1 \end{vmatrix} = 0 \implies$ **NO garantiza $(x(z), y(z))$**.
*(Interpretación geométrica: sobre la recta $x+y=2$, la altura $z = x^2 + (2-x)^2 = 2x^2 - 4x + 4$ alcanza su mínimo en $x=1, y=1, z=2$, por lo que la tangente a la curva es horizontal — $\vec{v}_T = \nabla F \times \nabla G = (1, -1, 0)$ tiene componente $z$ nula — y cerca de $z=2$ hay dos ramas simétricas para $z > 2$ y ninguna para $z < 2$).*
