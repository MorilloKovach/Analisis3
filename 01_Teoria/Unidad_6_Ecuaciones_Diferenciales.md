# Unidad 6 — Ecuaciones Diferenciales Ordinarias (1.º Orden)

> **Contenidos del programa oficial (3639):** Ecuaciones diferenciales ordinarias. Problemas geométricos con ecuaciones diferenciales. Teorema de existencia y unicidad. Ecuaciones diferenciales lineales de primer orden (homogéneas y no homogéneas). Problema de valor inicial. Soluciones por intervalos. Ecuaciones diferenciales totales exactas. Ejemplos de aplicaciones.

---

## 1. Conceptos fundamentales

Una **ecuación diferencial ordinaria (EDO)** de primer orden relaciona una variable independiente $x$, una función desconocida $y = y(x)$ y su primera derivada $y' = \frac{dy}{dx}$:
$$F(x, y, y') = 0 \qquad \text{o en forma normal: } \quad y' = f(x, y)$$

### Tipos de soluciones
1. **Solución de una EDO en un intervalo $I$:** es una función derivable $\phi: I \to \mathbb{R}$ (donde $I$ es un **intervalo abierto**) tal que al sustituir $y = \phi(x)$ y $y' = \phi'(x)$ la ecuación se cumple idénticamente para todo $x \in I$.
   - **¡Muy importante!** El dominio de una solución de una EDO **siempre es un intervalo** (nunca una unión disjunta de intervalos como $(-\infty, 0) \cup (0, +\infty)$). Por eso el programa menciona explícitamente **"Soluciones por intervalos"**.
2. **Solución general (familia uniparamétrica):** expresión que contiene una constante arbitraria $C \in \mathbb{R}$ (ej. $y = Ce^{2x}$ o implícitamente $G(x,y,C)=0$).
3. **Solución particular:** se obtiene al fijar un valor específico de $C$, normalmente a partir de una condición inicial.
4. **Solución singular:** solución que no puede obtenerse asignando ningún valor a $C$ en la solución general (suele aparecer al dividir por una expresión que puede anularse).

### Problema de Valor Inicial (PVI)
Consiste en resolver una EDO junto con una condición en un punto inicial $x_0$:
$$\begin{cases} y' = f(x, y) \\ y(x_0) = y_0 \end{cases}$$
Geométricamente, entre todas las curvas de la familia solución, elegimos la que pasa por el punto $(x_0, y_0)$.

---

## 2. Teorema de Existencia y Unicidad (Picard-Lindelöf)

Sea el PVI $\begin{cases} y' = f(x, y) \\ y(x_0) = y_0 \end{cases}$.

**Teorema:** Sea $R = \{(x,y) \in \mathbb{R}^2 : a < x < b,\; c < y < d\}$ un rectángulo abierto que contiene al punto $(x_0, y_0)$.
1. **Existencia (Peano):** Si $f(x, y)$ es **continua** en $R$, entonces existe **al menos una** solución $y = \phi(x)$ del PVI definida en algún intervalo abierto $I_0 = (x_0 - h, x_0 + h) \subseteq (a, b)$.
2. **Existencia y Unicidad (Picard-Lindelöf):** Si tanto $f(x, y)$ como su derivada parcial $\frac{\partial f}{\partial y}(x, y)$ son **continuas** en $R$, entonces existe un intervalo abierto $I_0 = (x_0 - h, x_0 + h)$ en el cual el PVI tiene una **única** solución.

### Observaciones clave (muy tomadas en teoría y práctica)
- Las condiciones son **suficientes**, no necesarias: que $\frac{\partial f}{\partial y}$ no sea continua en $(x_0, y_0)$ no garantiza que falle la unicidad, pero **sí** abre la puerta a múltiples soluciones.
- *Ejemplo clásico de pérdida de unicidad:* $y' = y^{1/3}$ con $y(0) = 0$. Aquí $f(x,y) = y^{1/3}$ es continua en $\mathbb{R}^2$ (luego **existe** solución), pero $f_y(x,y) = \frac{1}{3} y^{-2/3}$ **no existe en $y=0$**. Efectivamente, hay infinitas soluciones: $y(x) \equiv 0$, $y(x) = \left(\frac{2}{3}x\right)^{3/2}$ para $x \ge 0$ (y $0$ para $x<0$), etc.
- **Intervalo maximal de existencia:** es el mayor intervalo abierto que contiene a $x_0$ donde la solución particular está definida y satisface la EDO. Para una **EDO lineal** $y' + P(x)y = Q(x)$, el teorema garantiza que la única solución existe en **todo** intervalo abierto que contenga a $x_0$ donde $P(x)$ y $Q(x)$ sean continuas.

---

## 3. Problemas geométricos y Variables Separables

### A. EDO de variables separables
Tiene la forma:
$$\frac{dy}{dx} = g(x)\,h(y)$$
**Resolución:**
1. Buscar primero las **soluciones constantes (de equilibrio)**: valores $y = k$ tales que $h(k) = 0$ (para no perder soluciones al dividir!).
2. Para $h(y) \neq 0$, separar e integrar:
   $$\int \frac{dy}{h(y)} = \int g(x)\,dx + C$$

### B. Problemas geométricos con EDO
1. **Encontrar la EDO de una familia de curvas $F(x, y, C) = 0$:** derivar implícitamente respecto de $x$ y eliminar el parámetro $C$ entre la ecuación original y la derivada.
2. **Curvas con una propiedad geométrica de la recta tangente:** recordar que la pendiente de la tangente en $(x,y)$ es $m = y'$, y la de la recta normal es $m_N = -\frac{1}{y'}$.
   - Ecuación de la tangente en $(x, y)$: $Y - y = y'(X - x)$.
   - Intersección de la tangente con eje $x$: $X_0 = x - \frac{y}{y'}$; con eje $y$: $Y_0 = y - x\,y'$.
3. **Trayectorias ortogonales:** dada una familia de curvas $F(x, y, C) = 0$, hallar la familia de curvas que la cortan en ángulo recto ($90^\circ$) en cada punto:
   - *Paso 1:* Obtener la EDO de la familia original: $y' = f(x, y)$.
   - *Paso 2:* Reemplazar $y'$ por $-\frac{1}{y'}$ (condición de perpendicularidad de pendientes): $-\frac{1}{y'} = f(x, y) \iff y' = -\frac{1}{f(x, y)}$.
   - *Paso 3:* Resolver esta nueva EDO.

---

## 4. Ecuaciones Diferenciales Lineales de Primer Orden

### Forma estándar (o normal)
$$y' + P(x)\,y = Q(x)$$
*(Si la ecuación empieza con $a_1(x)\,y' + a_0(x)\,y = b(x)$, primero **dividí por $a_1(x)$** marcando los puntos donde $a_1(x) = 0$ porque parten los intervalos de solución).*

- Si $Q(x) \equiv 0$: **EDO lineal homogénea** $y' + P(x)\,y = 0$.
- Si $Q(x) \not\equiv 0$: **EDO lineal no homogénea**.

### Método 1: Factor Integrante (rápido y universal)
1. Llevar a la forma normal $y' + P(x)\,y = Q(x)$.
2. Calcular un factor integrante (elegimos constante de integración $0$):
   $$\mu(x) = e^{\int P(x)\,dx}$$
   *(Observación: si $\int P(x)\,dx = \ln|u(x)|$, podés tomar directamente $\mu(x) = u(x)$ dentro de cada intervalo donde $u(x)$ tiene signo constante).*
3. Multiplicar toda la ecuación normal por $\mu(x)$. El lado izquierdo **siempre** se convierte exactamente en la derivada de un producto:
   $$\frac{d}{dx}\big[\mu(x)\,y\big] = \mu(x)\,Q(x)$$
   *(Verificá siempre esta igualdad derivando $\mu(x)y$ por regla del producto!)*
4. Integrar ambos miembros respecto de $x$ y despejar $y$:
   $$y(x) = \frac{1}{\mu(x)}\left(\int \mu(x)\,Q(x)\,dx + C\right)$$

### Método 2: Homogénea + Variación de Parámetros (Método de Lagrange)
La estructura teórica importante es que la solución general es suma de la solución general homogénea más una particular: $y(x) = y_h(x) + y_p(x)$.
1. Resolver la **homogénea asociada** $y' + P(x)y = 0$ por variables separables:
   $$y_h(x) = C\,e^{-\int P(x)\,dx}$$
2. Proponer $y(x) = C(x)\,e^{-\int P(x)\,dx}$ (variar la constante $C$ a una función $C(x)$).
3. Sustituir en la EDO completa: los términos con $C(x)$ se cancelan siempre, quedando:
   $$C'(x)\,e^{-\int P(x)\,dx} = Q(x) \implies C'(x) = Q(x)\,e^{\int P(x)\,dx}$$
4. Integrar para hallar $C(x) = \int Q(x)\,e^{\int P(x)\,dx}\,dx + K$ y reemplazar en $y(x)$.

### Soluciones por intervalos (¡detalle muy evaluado en UNLaM!)
Si $P(x)$ o $Q(x)$ es discontinua en un punto $x = a$ (por ejemplo $x y' + 2y = x^2 \implies y' + \frac{2}{x}y = x$, donde $P(x) = \frac{2}{x}$ es discontinua en $x = 0$):
- Los intervalos de validez posibles son $(-\infty, 0)$ y $(0, +\infty)$.
- Si te dan un PVI con $x_0 = 1$, la solución vive en el intervalo **$(0, +\infty)$** (no en $\mathbb{R} \setminus \{0\}$).
- Si $Q(x)$ está definida **por tramos** (ej. $Q(x) = 1$ en $[0,1]$ y $Q(x) = 0$ para $x > 1$): se resuelve en el primer intervalo con el PVI, se calcula $y(1^-)$, y se usa ese valor como condición inicial $y(1^+) = y(1^-)$ para resolver el segundo intervalo buscando solución **continua** en $x=1$.

---

## 5. Ecuaciones Diferenciales Totales Exactas

Considere una EDO en forma diferencial:
$$M(x, y)\,dx + N(x, y)\,dy = 0$$

### Definición
La ecuación es **total exacta** en una región abierta $R \subseteq \mathbb{R}^2$ si existe una función potencial $U(x, y)$ de clase $C^1(R)$ tal que su diferencial total coincide con el lado izquierdo:
$$dU(x, y) = U_x(x, y)\,dx + U_y(x, y)\,dy = M(x, y)\,dx + N(x, y)\,dy$$
En ese caso la EDO equivale a $dU(x, y) = 0$, cuya solución general (en forma implícita) es:
$$U(x, y) = C$$

### Criterio de exactitud (Teorema — usa Teorema de Schwarz)
Sean $M, N \in C^1(R)$ donde $R$ es una región **simplemente conexa** (ej. un rectángulo o todo $\mathbb{R}^2$). Entonces $M\,dx + N\,dy = 0$ es exacta en $R$ **si y solo si**:
$$\frac{\partial M}{\partial y}(x, y) = \frac{\partial N}{\partial x}(x, y) \qquad \forall (x, y) \in R$$

### Algoritmo paso a paso para hallar $U(x, y)$
1. Verificar $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$.
2. Integrar $U_x = M(x, y)$ respecto de $x$ (manteniendo $y$ constante):
   $$U(x, y) = \int M(x, y)\,dx + g(y)$$
   *(La "constante" de integración respecto de $x$ es una función arbitraria $g(y)$).*
3. Derivar parcialmente esa expresión respecto de $y$ e igualar a $N(x, y)$:
   $$U_y(x, y) = \frac{\partial}{\partial y}\left(\int M\,dx\right) + g'(y) = N(x, y)$$
4. Despejar $g'(y)$. **¡Control de calidad!** En este paso **todas las $x$ deben cancelarse**; si queda alguna $x$, revisá tus cuentas o la exactitud.
5. Integrar $g'(y)$ respecto de $y$ (sin constante extra) para obtener $g(y)$.
6. Escribir la solución general implícita: **$U(x, y) = C$** *(¡no olvidar el $= C$!)*.

*(Nota breve: si $M_y \neq N_x$, a veces existe un **factor integrante** $\mu(x)$ si $\frac{M_y - N_x}{N}$ depende solo de $x$, con $\mu(x) = e^{\int \frac{M_y - N_x}{N}dx}$; o $\mu(y)$ si $\frac{N_x - M_y}{M}$ depende solo de $y$, con $\mu(y) = e^{\int \frac{N_x - M_y}{M}dy}$).*

---

## 6. Aplicaciones clásicas de EDO de primer orden (Zill Cap. 3)

| Modelo | Ecuación diferencial | Significado de variables |
| :--- | :--- | :--- |
| **Crecimiento / Decaimiento exponencial** (poblaciones, desintegración radiactiva) | $\frac{dP}{dt} = k\,P$ | $k > 0$: crecimiento; $k < 0$: decaimiento (vida media $t_{1/2} = \frac{\ln 2}{|k|}$) |
| **Ley de enfriamiento de Newton** | $\frac{dT}{dt} = k\,(T - T_m)$ ($k < 0$) | $T(t)$: temperatura del cuerpo; $T_m$: temperatura ambiente (constante o variable) |
| **Mezclas en tanques** | $\frac{dA}{dt} = R_{\text{entrada}} - R_{\text{salida}} = r_e c_e - r_s \frac{A(t)}{V(t)}$ | $A(t)$: cantidad de soluto; $V(t) = V_0 + (r_e - r_s)t$: volumen en el tanque. ¡Siempre da una **EDO lineal** en $A(t)$! |
| **Circuito serie RL** | $L\frac{di}{dt} + R\,i = E(t)$ | $i(t)$: corriente; $L$: inductancia; $R$: resistencia; $E(t)$: voltaje |
| **Circuito serie RC** | $R\frac{dq}{dt} + \frac{1}{C}\,q = E(t)$ | $q(t)$: carga en el capacitor ($i = dq/dt$) |
| **Caída libre con resistencia del aire proporcional a $v$** | $m\frac{dv}{dt} = mg - k\,v$ | $v(t)$: velocidad; velocidad límite $v_\infty = \frac{mg}{k}$ |
