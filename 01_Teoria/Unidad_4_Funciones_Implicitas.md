# Unidad 4 — Funciones Implícitas

> **Contenidos del programa oficial (3639):** Derivación de funciones implícitas. Condiciones suficientes de existencia y diferenciabilidad: el Teorema de la Función Implícita. Derivadas parciales y direccionales de funciones implícitas y en sistemas de funciones implícitas. Curvas implícitas, recta tangente y plano normal.
>
> **⭐ IMPORTANCIA CRÍTICA:** Esta unidad es el tema central de la **1.ª Evaluación (Trabajo Práctico Evaluable + Coloquio oral)**, que exige desarrollar ordenadamente el concepto **desde funciones de una variable hasta varias variables y sistemas**.

---

## 1. ¿Qué es una función definida en forma implícita?

Muchas veces una relación entre variables viene dada por una ecuación $F(x, y) = 0$ (o $F(x, y, z) = 0$) en la cual **no es posible** (o no conviene) despejar explícitamente una variable en términos de las demás.

- *Ejemplo despejable:* $x^2 + y^2 - 1 = 0$ no define una única función global $y = \varphi(x)$ en $[-1,1]$ (hay dos ramas: $y = +\sqrt{1-x^2}$ y $y = -\sqrt{1-x^2}$), pero **localmente**, alrededor de $P_0 = (0, 1)$, sí define una única función continua y derivable $y = +\sqrt{1-x^2}$. En cambio, alrededor de $(1, 0)$ (donde la tangente es vertical y $F_y(1,0) = 0$) **no** se puede despejar $y = \varphi(x)$ de manera única.
- *Ejemplo NO despejable algebraicamente:* $y^5 + xy + \operatorname{sen}(y) - x^3 = 0$. No existe fórmula elemental para $y(x)$, pero el **Teorema de la Función Implícita (TFI)** nos permite:
  1. **Garantizar** que existe una única función local $y = \varphi(x)$ de clase $C^1$ que pasa por un punto dado $(x_0, y_0)$.
  2. **Calcular sus derivadas** (primera, segunda, parciales, direccionales, plano tangente, etc.) sin necesidad de despejarla.

---

## 2. Caso 1: Una ecuación en dos variables — $F(x, y) = 0$ (función de 1 variable)

### Teorema de la Función Implícita (Cauchy-Dini, versión $\mathbb{R}^2$)
Sea $F: U \subseteq \mathbb{R}^2 \to \mathbb{R}$, donde $U$ es un conjunto abierto, y sea $P_0 = (x_0, y_0) \in U$. Si se cumplen las **tres hipótesis**:
1. **Pertenencia:** $F(x_0, y_0) = 0$.
2. **Regularidad:** $F \in C^1(U)$ (existen $F_x$ y $F_y$ y son continuas en un entorno abierto de $P_0$).
3. **No degeneración:** $F_y(x_0, y_0) \neq 0$.

**Tesis:** Existen entornos abiertos $I = (x_0 - \delta, x_0 + \delta)$ de $x_0$ y $J = (y_0 - \eta, y_0 + \eta)$ de $y_0$, y una **única** función $\varphi: I \to J$ tal que:
- $\varphi(x_0) = y_0$,
- $F(x, \varphi(x)) = 0$ para todo $x \in I$ (y para cada $x \in I$, $y = \varphi(x)$ es la única solución en $J$),
- $\varphi \in C^1(I)$, y su derivada viene dada por:
  $$\varphi'(x) = -\frac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))}$$

### Deducción de la fórmula de la derivada (por Regla de la Cadena)
Definimos $g(x) = F(x, \varphi(x)) = 0$ para todo $x \in I$. Como $F$ y $\varphi$ son diferenciables, derivamos ambos miembros respecto de $x$:
$$0 = \frac{d}{dx} F(x, \varphi(x)) = F_x(x, \varphi(x))\cdot 1 + F_y(x, \varphi(x))\cdot \varphi'(x)$$
Como $F_y(x_0, y_0) \neq 0$ y $F_y$ es continua, $F_y(x, \varphi(x)) \neq 0$ en un entorno de $x_0$, y podemos despejar:
$$\varphi'(x) = -\frac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))}$$

### Geometría en $\mathbb{R}^2$
- **Recta tangente** a la curva $F(x,y) = 0$ en $(x_0, y_0)$: $F_x(P_0)(x - x_0) + F_y(P_0)(y - y_0) = 0$ (equivalente a $y - y_0 = \varphi'(x_0)(x - x_0)$).
- **Observación clave para el coloquio:** El TFI da condiciones **suficientes**, NO necesarias. Por ejemplo, $F(x,y) = y^3 - x = 0$ en $(0,0)$ tiene $F_y(0,0) = 0$, pero igualmente despeja $y = \sqrt[3]{x}$ (aunque NO derivable en $0$); incluso $F(x,y) = (y - x)^3 = 0$ tiene $F_y(0,0) = 0$ y define la función $C^\infty$ $y = x$.

---

## 3. Caso 2: Una ecuación en tres (o $n+1$) variables — $F(x, y, z) = 0$

### Teorema de la Función Implícita (versión $\mathbb{R}^3$)
Sea $F: U \subseteq \mathbb{R}^3 \to \mathbb{R}$ ($U$ abierto) y $P_0 = (x_0, y_0, z_0) \in U$. Si:
1. $F(x_0, y_0, z_0) = 0$,
2. $F \in C^1(U)$,
3. $F_z(x_0, y_0, z_0) \neq 0$,

entonces existen un entorno abierto $V \subseteq \mathbb{R}^2$ de $(x_0, y_0)$, un intervalo abierto $J$ de $z_0$, y una **única** función $z = \varphi(x, y)$ de clase $C^1(V)$ con $\varphi(x_0, y_0) = z_0$, $F(x, y, \varphi(x,y)) = 0$ en $V$, y derivadas parciales:
$$\frac{\partial \varphi}{\partial x}(x, y) = -\frac{F_x(x, y, \varphi(x,y))}{F_z(x, y, \varphi(x,y))}, \qquad \frac{\partial \varphi}{\partial y}(x, y) = -\frac{F_y(x, y, \varphi(x,y))}{F_z(x, y, \varphi(x,y))}$$

### Derivada direccional de una función implícita $z = \varphi(x,y)$
Como el TFI garantiza que $\varphi \in C^1(V)$, entonces $\varphi$ es **diferenciable** en $(x_0, y_0)$! Por lo tanto, para cualquier versor $\hat{u} = (u_1, u_2)$:
$$D_{\hat{u}} \varphi(x_0, y_0) = \nabla \varphi(x_0, y_0) \cdot \hat{u} = -\frac{F_x(P_0)}{F_z(P_0)} u_1 - \frac{F_y(P_0)}{F_z(P_0)} u_2$$

### Plano tangente y recta normal a una superficie implícita $F(x,y,z) = 0$
Sustituyendo $\varphi_x(x_0, y_0) = -F_x/F_z$ y $\varphi_y(x_0, y_0) = -F_y/F_z$ en el plano tangente $z - z_0 = \varphi_x(x-x_0) + \varphi_y(y-y_0)$ y multiplicando por $F_z(P_0)$:
$$F_x(P_0)(x - x_0) + F_y(P_0)(y - y_0) + F_z(P_0)(z - z_0) = 0 \iff \nabla F(P_0)\cdot(X - P_0) = 0$$
- **Recta normal:** $X = P_0 + \lambda\,\nabla F(P_0)$, $\lambda \in \mathbb{R}$.
*(Esto vale incluso si $F_z(P_0) = 0$, siempre que $\nabla F(P_0) \neq \vec{0}$, pues basta despejar $x$ o $y$ en lugar de $z$).*

### Derivadas segundas de una función implícita (¡cuidado con la regla de la cadena!)
Al calcular $\frac{\partial^2 z}{\partial x^2}$ a partir de $\frac{\partial z}{\partial x} = -\frac{F_x(x, y, z(x,y))}{F_z(x, y, z(x,y))}$, recordá que **$z$ depende de $x$**! Por ejemplo:
$$\frac{\partial}{\partial x}\big[F_x(x, y, z(x,y))\big] = F_{xx} + F_{xz}\cdot \frac{\partial z}{\partial x}$$
También se puede derivar directamente la identidad $F_x + F_z z_x = 0$ respecto de $x$:
$$F_{xx} + F_{xz}z_x + (F_{zx} + F_{zz}z_x)z_x + F_z z_{xx} = 0$$
y despejar $z_{xx}$ (mucho más limpio y menos propenso a errores de cociente).

---

## 4. Caso 3: Sistemas de funciones implícitas

### A. Sistema de 2 ecuaciones con 3 variables (Curva implícita en $\mathbb{R}^3$)
Consideremos la intersección de dos superficies:
$$\begin{cases} F(x, y, z) = 0 \\ G(x, y, z) = 0 \end{cases}$$
Queremos saber si cerca de $P_0 = (x_0, y_0, z_0)$ el sistema define **dos variables en función de la tercera**, por ejemplo $y = y(x)$ y $z = z(x)$ (lo que parametriza localmente la curva intersección como $\vec{r}(x) = (x,\, y(x),\, z(x))$).

**Hipótesis del TFI para el sistema:**
1. $F(P_0) = 0$ y $G(P_0) = 0$.
2. $F, G \in C^1(U)$ en un abierto $U$ que contiene a $P_0$.
3. El **determinante Jacobiano** respecto de las variables dependientes $(y, z)$ es no nulo en $P_0$:
   $$\frac{\partial(F, G)}{\partial(y, z)}\bigg|_{P_0} = \begin{vmatrix} F_y(P_0) & F_z(P_0) \\ G_y(P_0) & G_z(P_0) \end{vmatrix} \neq 0$$

**Cálculo de $y'(x)$ y $z'(x)$:** Derivando ambas ecuaciones respecto de $x$ por Regla de la Cadena:
$$\begin{cases} F_x + F_y y' + F_z z' = 0 \\ G_x + G_y y' + G_z z' = 0 \end{cases} \iff \begin{pmatrix} F_y & F_z \\ G_y & G_z \end{pmatrix} \begin{pmatrix} y' \\ z' \end{pmatrix} = \begin{pmatrix} -F_x \\ -G_x \end{pmatrix}$$
Como el determinante de la matriz del sistema es $\frac{\partial(F,G)}{\partial(y,z)} \neq 0$, el sistema tiene solución única (por Cramer o eliminación):
$$y'(x_0) = -\frac{\frac{\partial(F, G)}{\partial(x, z)}\big|_{P_0}}{\frac{\partial(F, G)}{\partial(y, z)}\big|_{P_0}}, \qquad z'(x_0) = -\frac{\frac{\partial(F, G)}{\partial(y, x)}\big|_{P_0}}{\frac{\partial(F, G)}{\partial(y, z)}\big|_{P_0}}$$

### Geometría de la curva implícita: Recta tangente y Plano normal
Hay **dos caminos equivalentes** (y conviene conocer ambos para verificar):
1. **Con las derivadas implícitas:** la parametrización local es $\vec{r}(x) = (x, y(x), z(x))$, luego un vector director tangente en $P_0$ es:
   $$\vec{v}_1 = \big(1,\; y'(x_0),\; z'(x_0)\big)$$
2. **Con el producto vectorial de gradientes:** la curva pertenece a ambas superficies $F=0$ y $G=0$, por lo tanto su vector tangente es simultáneamente ortogonal a $\nabla F(P_0)$ y a $\nabla G(P_0)$:
   $$\vec{v}_2 = \nabla F(P_0) \times \nabla G(P_0) = \left(\frac{\partial(F,G)}{\partial(y,z)},\; -\frac{\partial(F,G)}{\partial(x,z)},\; \frac{\partial(F,G)}{\partial(x,y)}\right)_{P_0}$$
   ¡Notá que $\vec{v}_2 = \frac{\partial(F,G)}{\partial(y,z)}\big|_{P_0} \cdot \vec{v}_1$! Por eso exigir $\frac{\partial(F,G)}{\partial(y,z)} \neq 0$ equivale a que la primera componente de $\nabla F \times \nabla G$ sea no nula (la curva no tiene tangente perpendicular al eje $x$).

Con cualquiera de los vectores tangentes $\vec{v}_T$:
- **Recta tangente a la curva implícita en $P_0$:** $X = P_0 + \lambda\,\vec{v}_T$.
- **Plano normal a la curva implícita en $P_0$:** $\vec{v}_T \cdot (X - P_0) = 0$.

---

### B. Sistema de 2 ecuaciones con 4 variables: $\begin{cases} F(x, y, u, v) = 0 \\ G(x, y, u, v) = 0 \end{cases}$
Queremos despejar localmente $(u, v) = \big(u(x, y),\; v(x, y)\big)$ en función de $(x, y)$ cerca de $P_0 = (x_0, y_0, u_0, v_0)$.

**Hipótesis del TFI:**
1. $F(P_0) = 0$ y $G(P_0) = 0$.
2. $F, G \in C^1$ en un abierto que contiene a $P_0$.
3. $\frac{\partial(F, G)}{\partial(u, v)}\big|_{P_0} = \begin{vmatrix} F_u & F_v \\ G_u & G_v \end{vmatrix}_{P_0} \neq 0$.

**Cálculo de derivadas parciales ($u_x, v_x$ y $u_y, v_y$):**
- Para $u_x, v_x$: derivamos ambas ecuaciones respecto de $x$ (manteniendo $y$ constante):
  $$\begin{cases} F_x + F_u u_x + F_v v_x = 0 \\ G_x + G_u u_x + G_v v_x = 0 \end{cases}$$
- Para $u_y, v_y$: derivamos ambas ecuaciones respecto de $y$ (manteniendo $x$ constante):
  $$\begin{cases} F_y + F_u u_y + F_v v_y = 0 \\ G_y + G_u u_y + G_v v_y = 0 \end{cases}$$
- **Forma matricial unificada** (generalización a $m$ ecuaciones con $n$ variables independientes $\vec{x}$ y $m$ dependientes $\vec{y}$):
  $$D_{\vec{x}} \vec{\varphi}(\vec{x}_0) = -\big[D_{\vec{y}} \vec{F}(P_0)\big]^{-1} \cdot D_{\vec{x}} \vec{F}(P_0)$$
  donde $D_{\vec{y}} \vec{F}(P_0)$ es la submatriz Jacobiana cuadrada $m \times m$ respecto de las variables dependientes, invertible precisamente porque su determinante Jacobiano es $\neq 0$.
- **Derivadas direccionales de $u(x,y)$ o $v(x,y)$:** una vez hallados $\nabla u(x_0, y_0) = (u_x, u_y)$ y $\nabla v(x_0, y_0) = (v_x, v_y)$, como $u, v \in C^1$, vale $D_{\hat{w}} u(x_0, y_0) = \nabla u(x_0, y_0) \cdot \hat{w}$.

---

## 5. Idea intuitiva de la demostración del TFI (en $\mathbb{R}^2$, clave para el Coloquio)

En el coloquio suelen preguntar: *"¿Por qué pedimos $F_y(x_0, y_0) \neq 0$ y $F \in C^1$? ¿Cómo se prueba que existe $\varphi(x)$?"*

La idea conceptual en 4 pasos (caso $F(x,y)=0$):
1. **Signo constante de $F_y$:** Como $F_y$ es continua y $F_y(x_0, y_0) \neq 0$, supongamos sin pérdida de generalidad $F_y(x_0, y_0) > 0$. Por conservación del signo, existe un rectángulo cerrado $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$ donde $F_y(x, y) > 0$ en todo $R$.
2. **Monotonía estricta en $y$:** Para cada $x$ fijo, la función $y \mapsto F(x, y)$ es **estrictamente creciente**. Como $F(x_0, y_0) = 0$, se tiene $F(x_0, y_0 - b) < 0$ y $F(x_0, y_0 + b) > 0$.
3. **Teorema de Bolzano (existencia y unicidad):** Por continuidad de $F$ en los bordes inferior y superior, achicando el intervalo horizontal a $I = (x_0 - \delta, x_0 + \delta)$ seguimos teniendo $F(x, y_0 - b) < 0$ y $F(x, y_0 + b) > 0$ para todo $x \in I$. Por Bolzano, para cada $x \in I$ existe un valor $y = \varphi(x) \in (y_0 - b, y_0 + b)$ donde $F(x, \varphi(x)) = 0$; y por la monotonía estricta ($F_y > 0$), ese valor es **único**.
4. **Continuidad y derivabilidad de $\varphi$:** Repitiendo el argumento en cajas cada vez más chicas se prueba la continuidad de $\varphi$; luego aplicando el Teorema del Valor Medio (Lagrange) a $F(x+h, y+k) - F(x,y) = 0$ se obtiene el cociente incremental $\frac{\varphi(x+h)-\varphi(x)}{h} = -\frac{F_x(\xi)}{F_y(\eta)} \to -\frac{F_x(x,\varphi(x))}{F_y(x,\varphi(x))}$.
