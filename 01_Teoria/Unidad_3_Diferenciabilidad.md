# Unidad 3 — Diferenciabilidad

> **Contenidos del programa oficial (3639):** Derivación de funciones vectoriales de una variable, recta tangente y plano normal. Derivadas parciales y direccionales. Diferenciabilidad. Relación entre diferenciabilidad, continuidad y derivadas direccionales. Relación entre diferenciabilidad y la continuidad de las derivadas parciales. El diferencial. Función lineal aproximante. Plano tangente y recta normal. Vector gradiente, propiedades. Matriz jacobiana. Diferenciabilidad de funciones compuestas: regla de la cadena (casos I y II).

---

## 1. Derivación de funciones vectoriales de una variable

Sea $\vec{r}: I \subseteq \mathbb{R} \to \mathbb{R}^3$, $\vec{r}(t) = (x(t), y(t), z(t))$. Su derivada en $t_0 \in I$ es:
$$\vec{r}'(t_0) = \lim_{h \to 0} \frac{\vec{r}(t_0 + h) - \vec{r}(t_0)}{h} = \big(x'(t_0),\; y'(t_0),\; z'(t_0)\big)$$
siempre que existan las derivadas de las tres componentes.

### Interpretación física y geométrica
- Si $t$ es el tiempo, $\vec{r}'(t_0)$ es el **vector velocidad** (tangente a la curva en $P_0 = \vec{r}(t_0)$ apuntando en el sentido de crecimiento de $t$).
- **Curva suave (regular) en $t_0$:** $\vec{r}'(t_0) \neq \vec{0}$.
- **Recta tangente** a la curva en $P_0 = \vec{r}(t_0)$:
  $$X = \vec{r}(t_0) + \lambda\,\vec{r}'(t_0), \qquad \lambda \in \mathbb{R}$$
- **Plano normal** a la curva en $P_0 = \vec{r}(t_0)$ (plano perpendicular a la recta tangente que pasa por $P_0$):
  $$\vec{r}'(t_0) \cdot \big(X - \vec{r}(t_0)\big) = 0 \iff x'(t_0)(x - x_0) + y'(t_0)(y - y_0) + z'(t_0)(z - z_0) = 0$$

### Reglas útiles de derivación vectorial
- $(\vec{u} + \vec{v})' = \vec{u}' + \vec{v}'$
- $(\alpha(t)\,\vec{u}(t))' = \alpha'(t)\vec{u}(t) + \alpha(t)\vec{u}'(t)$
- $(\vec{u} \cdot \vec{v})' = \vec{u}'\cdot \vec{v} + \vec{u}\cdot \vec{v}'$ *(consecuencia: si $\|\vec{r}(t)\| = \text{cte}$, entonces $\vec{r}(t) \perp \vec{r}'(t)$)*
- $(\vec{u} \times \vec{v})' = \vec{u}' \times \vec{v} + \vec{u} \times \vec{v}'$ *(¡respetar el orden del producto vectorial!)*

---

## 2. Derivadas parciales y derivadas direccionales

Sea $f: D \subseteq \mathbb{R}^2 \to \mathbb{R}$ y $P_0 = (x_0, y_0) \in \operatorname{int}(D)$.

### A. Derivadas parciales
Se obtienen derivando respecto de una variable manteniendo las demás constantes:
$$f_x(x_0, y_0) = \frac{\partial f}{\partial x}(x_0, y_0) = \lim_{h \to 0} \frac{f(x_0 + h, y_0) - f(x_0, y_0)}{h}$$
$$f_y(x_0, y_0) = \frac{\partial f}{\partial y}(x_0, y_0) = \lim_{k \to 0} \frac{f(x_0, y_0 + k) - f(x_0, y_0)}{k}$$

- **Interpretación geométrica:** $f_x(x_0, y_0)$ es la pendiente de la recta tangente a la curva intersección de la superficie $z = f(x,y)$ con el plano $y = y_0$ en $(x_0, y_0, f(x_0, y_0))$. Análogamente $f_y(x_0, y_0)$ con el plano $x = x_0$.
- **Cuándo usar la definición (cociente incremental):** siempre que $f$ esté definida **por ramas** y $P_0$ sea un punto de cambio de rama, o donde las reglas de derivación presenten $0/0$ o raíces no derivables.

### B. Derivada direccional
Sea $\hat{u} = (u_1, u_2)$ un **vector unitario** ($\|\hat{u}\| = \sqrt{u_1^2 + u_2^2} = 1$). La **derivada direccional** de $f$ en $P_0$ en la dirección y sentido de $\hat{u}$ es:
$$D_{\hat{u}} f(P_0) = \lim_{h \to 0} \frac{f(P_0 + h\hat{u}) - f(P_0)}{h} = \lim_{h \to 0} \frac{f(x_0 + h u_1,\; y_0 + h u_2) - f(x_0, y_0)}{h}$$

- **Casos particulares:** $D_{(1,0)} f(P_0) = f_x(P_0)$ y $D_{(0,1)} f(P_0) = f_y(P_0)$.
- **¡Ojo!** Si el enunciado te da un vector $\vec{v}$ que **no es unitario** (por ej. $\vec{v} = (3,4)$), primero **normalizalo**: $\hat{u} = \frac{\vec{v}}{\|\vec{v}\|} = \left(\frac{3}{5}, \frac{4}{5}\right)$.
- **Nota:** $D_{-\hat{u}} f(P_0) = -D_{\hat{u}} f(P_0)$ siempre que exista una de ellas.

---

## 3. Diferenciabilidad

En una variable, "derivable" y "diferenciable" eran equivalentes. En **varias variables**, la mera existencia de derivadas parciales (¡incluso de todas las direccionales!) **NO** alcanza para garantizar un comportamiento suave (plano tangente) ni continuidad. Por eso se define la **diferenciabilidad** mediante la existencia de una buena aproximación lineal.

### Definición de diferenciabilidad en $P_0 = (x_0, y_0)$
Decimos que $f: D \subseteq \mathbb{R}^2 \to \mathbb{R}$ es **diferenciable en $P_0 \in \operatorname{int}(D)$** si existen $f_x(P_0)$ y $f_y(P_0)$ y se cumple:
$$\lim_{(h,k)\to(0,0)} \frac{f(x_0+h,\, y_0+k) - f(x_0, y_0) - f_x(P_0)\,h - f_y(P_0)\,k}{\sqrt{h^2 + k^2}} = 0$$

Equivalentemente, el incremento $\Delta f = f(x_0+h, y_0+k) - f(x_0, y_0)$ puede escribirse como:
$$\Delta f = \underbrace{f_x(P_0)\,h + f_y(P_0)\,k}_{df(P_0)(h,k)} + \varepsilon(h,k)\,\sqrt{h^2 + k^2}, \qquad \text{con } \lim_{(h,k)\to(0,0)} \varepsilon(h,k) = 0$$

### Teoremas fundamentales de relación (¡TEMA ESTRELLA DE PARCIALES Y FINALES!)

1. **Diferenciabilidad $\implies$ Continuidad:**
   Si $f$ es diferenciable en $P_0$, entonces **$f$ es continua en $P_0$**.
   - *Contrarrecíproco útil:* Si $f$ **no es continua** en $P_0$, entonces **no es diferenciable** en $P_0$ (¡ahorra tiempo en parciales!).
2. **Diferenciabilidad $\implies$ Existencia de todas las derivadas direccionales y fórmula del gradiente:**
   Si $f$ es diferenciable en $P_0$, entonces existe $D_{\hat{u}} f(P_0)$ para **todo** versor $\hat{u}$ y se calcula mediante:
   $$D_{\hat{u}} f(P_0) = \nabla f(P_0) \cdot \hat{u} = f_x(P_0)\,u_1 + f_y(P_0)\,u_2$$
   - *Contrarrecíproco útil:* Si para algún versor $\hat{u}$, $D_{\hat{u}} f(P_0) \neq \nabla f(P_0)\cdot \hat{u}$ (o no existe), entonces $f$ **NO es diferenciable** en $P_0$.
   - **⚠️ ¡Cuidado!** Nunca uses $\nabla f(P_0)\cdot \hat{u}$ si no verificaste primero que $f$ es diferenciable en $P_0$. Si $f$ no es diferenciable, la fórmula puede dar un número falso; hay que usar el **límite por definición**.
3. **Condición suficiente de diferenciabilidad (Clase $C^1$):**
   Si las derivadas parciales $f_x$ y $f_y$ existen en un entorno abierto de $P_0$ y son **continuas en $P_0$** (en particular si $f \in C^1$ en un entorno de $P_0$), entonces **$f$ es diferenciable en $P_0$**.

### Mapa resumen de implicaciones
```
  f ∈ C¹ en un entorno de P₀   (condición SUFICIENTE, no necesaria)
              │
              ▼
    f es DIFERENCIABLE en P₀
         ╱          ╲
        ▼            ▼
  f es CONTINUA   ∃ D_u f(P₀) = ∇f(P₀)·u  ∀ versor u
     en P₀             │
                       ▼
                  ∃ f_x(P₀), f_y(P₀)
```
*(Ninguna de las flechas se invierte en general. Ver los contraejemplos exactos en `02_Ejercicios_Teoricos/`).*

---

## 4. El diferencial, función lineal aproximante, plano tangente y recta normal

Sea $f$ diferenciable en $P_0 = (x_0, y_0)$ y $z_0 = f(x_0, y_0)$:

- **El diferencial** en $P_0$ es la aplicación lineal de los incrementos $(dx, dy) = (h, k)$:
  $$df(P_0)(dx, dy) = f_x(x_0, y_0)\,dx + f_y(x_0, y_0)\,dy$$
  Sirve para aproximar el cambio real $\Delta f = f(x_0 + dx, y_0 + dy) - f(x_0, y_0) \approx df(P_0)(dx, dy)$ cuando $dx, dy$ son pequeños (análisis de errores y propagación).
- **Función lineal aproximante** (polinomio de Taylor de orden 1):
  $$L(x, y) = f(x_0, y_0) + f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)$$
  Cumple $f(x,y) \approx L(x,y)$ para $(x,y)$ cercano a $(x_0, y_0)$.
- **Plano tangente** a la superficie gráfica $z = f(x,y)$ en $Q_0 = (x_0, y_0, z_0)$:
  $$z = z_0 + f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)$$
  o en forma implícita: $f_x(P_0)(x - x_0) + f_y(P_0)(y - y_0) - (z - z_0) = 0$.
- **Vector normal al plano tangente:** $\vec{N} = \big(f_x(x_0, y_0),\; f_y(x_0, y_0),\; -1\big)$ (o su opuesto).
- **Recta normal** a la superficie $z = f(x,y)$ en $Q_0$:
  $$(x, y, z) = (x_0, y_0, z_0) + \lambda\,\big(f_x(x_0, y_0),\; f_y(x_0, y_0),\; -1\big), \qquad \lambda \in \mathbb{R}$$

---

## 5. Vector gradiente y sus propiedades geométricas

Para $f: D \subseteq \mathbb{R}^n \to \mathbb{R}$, el **vector gradiente** en $P_0$ es:
$$\nabla f(P_0) = \big(f_{x_1}(P_0),\; f_{x_2}(P_0),\; \dots,\; f_{x_n}(P_0)\big)$$

Si **$f$ es diferenciable en $P_0$** y $\nabla f(P_0) \neq \vec{0}$:
Como $D_{\hat{u}} f(P_0) = \nabla f(P_0)\cdot \hat{u} = \|\nabla f(P_0)\|\,\underbrace{\|\hat{u}\|}_{1}\cos\theta = \|\nabla f(P_0)\|\cos\theta$ (donde $\theta$ es el ángulo entre $\nabla f(P_0)$ y $\hat{u}$):

1. **Dirección de máximo crecimiento:** cuando $\cos\theta = 1$ ($\theta = 0$), es decir en la dirección del gradiente:
   $$\hat{u}_{\max} = \frac{\nabla f(P_0)}{\|\nabla f(P_0)\|}, \qquad D_{\hat{u}_{\max}} f(P_0) = \|\nabla f(P_0)\|$$
2. **Dirección de máximo decrecimiento:** cuando $\cos\theta = -1$ ($\theta = \pi$):
   $$\hat{u}_{\min} = -\frac{\nabla f(P_0)}{\|\nabla f(P_0)\|}, \qquad D_{\hat{u}_{\min}} f(P_0) = -\|\nabla f(P_0)\|$$
3. **Derivada direccional nula:** cuando $\cos\theta = 0$ ($\hat{u} \perp \nabla f(P_0)$).
4. **Perpendicularidad a conjuntos de nivel (demostración clásica por Regla de la Cadena):**
   - En $\mathbb{R}^2$: $\nabla f(x_0, y_0)$ es **perpendicular a la curva de nivel** $f(x,y) = k$ que pasa por $(x_0, y_0)$.
   - En $\mathbb{R}^3$: $\nabla f(x_0, y_0, z_0)$ es **perpendicular a la superficie de nivel** $f(x,y,z) = k$ que pasa por $(x_0, y_0, z_0)$. Por lo tanto, el **plano tangente** a la superficie de nivel $F(x,y,z)=k$ en $P_0$ es $\nabla F(P_0)\cdot (X - P_0) = 0$.

---

## 6. Matriz Jacobiana y Regla de la Cadena

### Matriz Jacobiana
Sea $\vec{F}: D \subseteq \mathbb{R}^n \to \mathbb{R}^m$, $\vec{F}(x_1, \dots, x_n) = (F_1, \dots, F_m)$. La **matriz Jacobiana** de $\vec{F}$ en $P_0$ es la matriz $m \times n$ cuyas filas son los gradientes de cada componente:
$$D\vec{F}(P_0) = J_{\vec{F}}(P_0) = \begin{pmatrix}
\frac{\partial F_1}{\partial x_1} & \frac{\partial F_1}{\partial x_2} & \cdots & \frac{\partial F_1}{\partial x_n} \\
\frac{\partial F_2}{\partial x_1} & \frac{\partial F_2}{\partial x_2} & \cdots & \frac{\partial F_2}{\partial x_n} \\
\vdots & \vdots & \ddots & \vdots \\
\frac{\partial F_m}{\partial x_1} & \frac{\partial F_m}{\partial x_2} & \cdots & \frac{\partial F_m}{\partial x_n}
\end{pmatrix}_{P_0}$$
- Si $m = 1$ (campo escalar): $D f(P_0) = \nabla f(P_0)$ (fila $1 \times n$).
- Si $n = 1$ (curva): $D\vec{r}(t_0) = (\vec{r}'(t_0))^T$ (columna $m \times 1$).
- Una función vectorial $\vec{F}$ es diferenciable en $P_0$ $\iff$ cada componente $F_i$ lo es, y su diferencial es la transformación lineal $\vec{h} \mapsto D\vec{F}(P_0)\,\vec{h}$.

### Regla de la Cadena (Teorema general)
Si $\vec{g}: A \subseteq \mathbb{R}^n \to \mathbb{R}^p$ es diferenciable en $P_0$ y $\vec{f}: B \subseteq \mathbb{R}^p \to \mathbb{R}^m$ es diferenciable en $Q_0 = \vec{g}(P_0)$, entonces la composición $\vec{h} = \vec{f} \circ \vec{g}$ es diferenciable en $P_0$ y:
$$D(\vec{f} \circ \vec{g})(P_0) = D\vec{f}(\vec{g}(P_0)) \cdot D\vec{g}(P_0)$$

### Casos particulares del programa (Semanas 5 y 6)

#### Caso I: Campo escalar compuesto con curva ($w = f(x(t), y(t), z(t))$)
Aquí $t \mapsto \vec{r}(t) \mapsto f(\vec{r}(t))$. La derivada total respecto de $t$ es:
$$\frac{dw}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt} + \frac{\partial f}{\partial z}\frac{dz}{dt} = \nabla f(\vec{r}(t)) \cdot \vec{r}'(t)$$

*Aplicación directa:* si $\vec{r}(t)$ es cualquier curva suave contenida en la superficie de nivel $f(x,y,z) = k$ con $\vec{r}(t_0) = P_0$, entonces $f(\vec{r}(t)) = k$ constante $\implies 0 = \frac{d}{dt}f(\vec{r}(t))\big|_{t_0} = \nabla f(P_0)\cdot \vec{r}'(t_0) \implies \nabla f(P_0) \perp \vec{r}'(t_0)$.

#### Caso II: Campo escalar con cambio de varias variables ($z = f(u(x,y), v(x,y))$)
Árbol de dependencias: $z$ depende de $u, v$; y tanto $u$ como $v$ dependen de $x, y$:
$$\frac{\partial z}{\partial x} = \frac{\partial f}{\partial u}\frac{\partial u}{\partial x} + \frac{\partial f}{\partial v}\frac{\partial v}{\partial x}, \qquad \frac{\partial z}{\partial y} = \frac{\partial f}{\partial u}\frac{\partial u}{\partial y} + \frac{\partial f}{\partial v}\frac{\partial v}{\partial y}$$

> **💡 Truco anti-confusión para Regla de la Cadena:**
> Cuando una expresión tiene la misma letra en distintos lugares, ej. $g(x,y) = f(x^2 - y,\, 3x + y^2)$, **renombrá las variables internas** $u = x^2 - y$, $v = 3x + y^2$, y usá $f_1$ o $f_u$, $f_2$ o $f_v$ (¡nunca escribas $f_x$ para dos cosas distintas!).
> Y acordate dónde se evalúa cada derivada: $f_u$ y $f_v$ se evalúan en **$(u(x_0,y_0),\, v(x_0,y_0))$**, NO en $(x_0, y_0)$.
