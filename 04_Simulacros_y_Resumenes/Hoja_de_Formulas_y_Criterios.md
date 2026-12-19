# Hoja de Fórmulas y Criterios Rápidos — Análisis Matemático III (3639)

Resumen de referencia rápida para repaso previo a parciales, coloquio y examen final.

---

## Unidad 1 — Funciones de Varias Variables y Topología

- **Bola abierta (entorno)** de centro $P_0 \in \mathbb{R}^n$ y radio $r > 0$: $B(P_0, r) = \{P \in \mathbb{R}^n : \|P - P_0\| < r\}$.
- **Punto interior:** $\exists r > 0$ tal que $B(P_0, r) \subseteq A$.
- **Punto frontera:** $\forall r > 0$, $B(P_0, r)$ contiene puntos de $A$ y puntos de $A^c$.
- **Conjunto abierto:** todos sus puntos son interiores ($A = \operatorname{int}(A)$).
- **Conjunto cerrado:** contiene a todos sus puntos frontera ($\partial A \subseteq A$), equivalente a que $A^c$ es abierto.
- **Conjunto de nivel $k$** de $f: D \subseteq \mathbb{R}^n \to \mathbb{R}$: $C_k = \{X \in D : f(X) = k\}$ (curvas de nivel si $n=2$; superficies de nivel si $n=3$).

### Cuádricas básicas en $\mathbb{R}^3$
| Superficie | Ecuación canónica | Identificación rápida |
| :--- | :--- | :--- |
| **Elipsoide / Esfera** | $\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$ | 3 cuadrados positivos $=1$ |
| **Paraboloide elíptico** | $z = \frac{x^2}{a^2}+\frac{y^2}{b^2}$ | 1 variable lineal, 2 cuadráticas mismo signo |
| **Paraboloide hiperbólico (silla)** | $z = \frac{x^2}{a^2}-\frac{y^2}{b^2}$ | 1 variable lineal, 2 cuadráticas distinto signo |
| **Cono elíptico** | $z^2 = \frac{x^2}{a^2}+\frac{y^2}{b^2}$ | 3 cuadrados, igualado a $0$, un signo distinto |
| **Hiperboloide de 1 hoja** | $\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=1$ | 2 signos $+$, 1 signo $-$, $=1$ |
| **Hiperboloide de 2 hojas** | $-\frac{x^2}{a^2}-\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$ | 1 signo $+$, 2 signos $-$, $=1$ |
| **Cilindro** | Falta una variable, ej. $x^2+y^2=R^2$ | Generatrices paralelas al eje ausente |

---

## Unidad 2 — Límite y Continuidad

- **Límite doble:** $\lim_{(x,y)\to(x_0,y_0)} f(x,y) = L \iff \forall \varepsilon > 0,\; \exists \delta > 0 : 0 < \sqrt{(x-x_0)^2+(y-y_0)^2} < \delta \implies |f(x,y)-L| < \varepsilon$.
- **Estrategia práctica:**
  1. Evaluar por continuidad / álgebra. Si da indeterminación:
  2. Probar **límites iterados** ($\lim_{x\to x_0}\lim_{y\to y_0}$ y $\lim_{y\to y_0}\lim_{x\to x_0}$), **radiales** ($y - y_0 = m(x - x_0)$) y **curvas** ($y - y_0 = k(x - x_0)^p$, etc.). Si dos caminos dan valores distintos (o depende del parámetro $m$ o $k$) $\implies$ **NO existe el límite doble**.
  3. Si todos los caminos dan el mismo candidato $L$: probar $|f(x,y)-L| \le g(x,y) \to 0$ (acotación / Sandwich / polares con cota uniforme independiente de $\theta$).
- **Continuidad en $P_0$:** (1) $\exists f(P_0)$, (2) $\exists \lim_{P\to P_0} f(P) = L$ finito, (3) $L = f(P_0)$.
  - Si existe $L$ finito pero $f(P_0)$ no existe o $f(P_0) \neq L$: **discontinuidad evitable**.
  - Si no existe el límite doble o es infinito: **discontinuidad esencial**.

---

## Unidad 3 — Diferenciabilidad, Gradiente y Regla de la Cadena

- **Curva parametrizada** $\vec{r}(t) = (x(t), y(t), z(t))$ en $P_0 = \vec{r}(t_0)$ (con $\vec{r}'(t_0) \neq \vec{0}$):
  - **Recta tangente:** $X = \vec{r}(t_0) + \lambda\,\vec{r}'(t_0)$.
  - **Plano normal:** $\vec{r}'(t_0) \cdot (X - \vec{r}(t_0)) = 0$.
- **Derivada direccional** en dirección de un versor $\hat{u} = (u_1, u_2)$ ($\|\hat{u}\|=1$):
  $$D_{\hat{u}} f(P_0) = \lim_{h\to 0} \frac{f(P_0 + h\hat{u}) - f(P_0)}{h}$$
- **Diferenciabilidad en $P_0 = (x_0, y_0)$:** $f$ es diferenciable si existen $f_x(P_0), f_y(P_0)$ y:
  $$\lim_{(h,k)\to(0,0)} \frac{f(x_0+h, y_0+k) - f(x_0,y_0) - f_x(P_0)h - f_y(P_0)k}{\sqrt{h^2+k^2}} = 0$$
- **Jerarquía de implicaciones (¡clave en exámenes!):**
  $$f \in C^1 \text{ en entorno de } P_0 \;\Longrightarrow\; f \text{ diferenciable en } P_0 \;\Longrightarrow\; \begin{cases} f \text{ continua en } P_0 \\ \exists D_{\hat{u}} f(P_0) = \nabla f(P_0)\cdot \hat{u}\;\forall \hat{u} \end{cases}$$
  *(¡Ninguna flecha es reversible en general!)*
- **Diferencial:** $df(P_0)(dx, dy) = f_x(P_0)\,dx + f_y(P_0)\,dy = \nabla f(P_0)\cdot (dx, dy)$.
- **Función lineal aproximante y Plano tangente** a $z = f(x,y)$ en $P_0(x_0, y_0, z_0)$:
  $$z = L(x,y) = f(x_0, y_0) + f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)$$
  - **Vector normal al plano tangente:** $\vec{N} = (f_x(x_0,y_0),\; f_y(x_0,y_0),\; -1)$.
  - **Recta normal:** $(x,y,z) = (x_0, y_0, z_0) + \lambda\,(f_x(x_0,y_0),\; f_y(x_0,y_0),\; -1)$.
- **Propiedades del gradiente** $\nabla f(P_0)$ (si $f$ es diferenciable y $\nabla f(P_0) \neq \vec{0}$):
  - Dirección de máximo crecimiento: $\hat{u}_{\max} = \frac{\nabla f(P_0)}{\|\nabla f(P_0)\|}$, tasa máxima $= \|\nabla f(P_0)\|$.
  - Dirección de máximo decrecimiento: $-\hat{u}_{\max}$, tasa mínima $= -\|\nabla f(P_0)\|$.
  - Derivada nula: $\hat{u} \perp \nabla f(P_0)$.
  - $\nabla f(P_0)$ es **ortogonal** a la curva/superficie de nivel que pasa por $P_0$.
- **Matriz Jacobiana** de $\vec{F}: \mathbb{R}^n \to \mathbb{R}^m$: $(D\vec{F})_{ij} = \frac{\partial F_i}{\partial x_j}$ ($m$ filas, $n$ columnas).
- **Regla de la cadena:**
  - **Caso I:** $w = f(\vec{r}(t)) \implies \frac{dw}{dt} = \nabla f(\vec{r}(t))\cdot \vec{r}'(t)$.
  - **Caso II:** $z = f(u(x,y), v(x,y)) \implies \frac{\partial z}{\partial x} = f_u u_x + f_v v_x$, $\;\frac{\partial z}{\partial y} = f_u u_y + f_v v_y$.
  - **Forma matricial general:** $D(\vec{f} \circ \vec{g})(P_0) = D\vec{f}(\vec{g}(P_0)) \cdot D\vec{g}(P_0)$.

---

## Unidad 4 — Funciones Implícitas

### 1. Una ecuación en $\mathbb{R}^2$: $F(x, y) = 0$
- **Hipótesis del TFI en $(x_0, y_0)$:** (1) $F(x_0, y_0) = 0$, (2) $F \in C^1$ en un entorno abierto de $(x_0, y_0)$, (3) $F_y(x_0, y_0) \neq 0$.
- **Tesis:** existe única $y = \varphi(x)$ de clase $C^1$ en un entorno de $x_0$ con $\varphi(x_0)=y_0$, $F(x, \varphi(x))=0$, y:
  $$\varphi'(x) = -\frac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))}$$

### 2. Una ecuación en $\mathbb{R}^3$: $F(x, y, z) = 0$
- **Hipótesis en $P_0(x_0, y_0, z_0)$:** (1) $F(P_0) = 0$, (2) $F \in C^1$ en entorno de $P_0$, (3) $F_z(P_0) \neq 0$.
- **Tesis:** existe única $z = \varphi(x, y) \in C^1$ cerca de $(x_0, y_0)$ con:
  $$\frac{\partial z}{\partial x} = -\frac{F_x}{F_z}, \qquad \frac{\partial z}{\partial y} = -\frac{F_y}{F_z}$$
- **Plano tangente a la superficie $F(x,y,z)=0$ en $P_0$** (si $\nabla F(P_0) \neq \vec{0}$):
  $$\nabla F(P_0)\cdot(X - P_0) = 0$$

### 3. Sistema de 2 ecuaciones
- **Curva implícita en $\mathbb{R}^3$:** $\begin{cases} F(x,y,z)=0 \\ G(x,y,z)=0 \end{cases}$ define $(y(x), z(x))$ cerca de $P_0$ si $F,G \in C^1$, $F(P_0)=G(P_0)=0$ y:
  $$J = \frac{\partial(F,G)}{\partial(y,z)}\bigg|_{P_0} = \begin{vmatrix} F_y & F_z \\ G_y & G_z \end{vmatrix}_{P_0} \neq 0$$
  - **Derivadas por Cramer:** $y' = -\frac{\partial(F,G)/\partial(x,z)}{\partial(F,G)/\partial(y,z)}$, $\;z' = -\frac{\partial(F,G)/\partial(y,x)}{\partial(F,G)/\partial(y,z)}$.
  - **Vector tangente a la curva intersección:** $\vec{v}_T = \nabla F(P_0) \times \nabla G(P_0)$ (si $\neq \vec{0}$).
  - **Recta tangente:** $X = P_0 + \lambda\,\vec{v}_T$. **Plano normal:** $\vec{v}_T \cdot (X - P_0) = 0$.
- **Sistema general $\begin{cases} F(x,y,u,v)=0 \\ G(x,y,u,v)=0 \end{cases}$** para despejar $(u(x,y), v(x,y))$: requiere $\frac{\partial(F,G)}{\partial(u,v)}\big|_{P_0} \neq 0$ y se deriva todo respecto de $x$ (y luego respecto de $y$) formando un sistema lineal $2\times 2$.

---

## Unidad 5 — Taylor y Extremos

- **Teorema de Schwarz:** si $f_{xy}$ y $f_{yx}$ son continuas en un entorno de $P_0$, entonces $f_{xy}(P_0) = f_{yx}(P_0)$.
- **Polinomio de Taylor de orden 2** de $f(x,y)$ en $P_0 = (x_0, y_0)$ (con $h = x-x_0$, $k = y-y_0$):
  $$P_2(x,y) = f(P_0) + f_x(P_0)h + f_y(P_0)k + \frac{1}{2}\Big(f_{xx}(P_0)h^2 + 2f_{xy}(P_0)hk + f_{yy}(P_0)k^2\Big)$$
- **Extremos libres** (interior del dominio, $f \in C^2$):
  1. **Condición necesaria (puntos críticos):** $\nabla f(P_0) = (0, 0)$ (o donde no existen derivadas).
  2. **Matriz Hessiana y determinante:** $H(P_0) = \det\begin{pmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{pmatrix}_{P_0} = f_{xx} f_{yy} - (f_{xy})^2$.
  3. **Criterio suficiente:**
     - $H > 0$ y $f_{xx} > 0 \implies$ **mínimo local estricto**.
     - $H > 0$ y $f_{xx} < 0 \implies$ **máximo local estricto**.
     - $H < 0 \implies$ **punto de ensilladura**.
     - $H = 0 \implies$ **no decide** (estudiar $\Delta f$ por definición).
- **Extremos condicionados (Lagrange):** optimizar $f(x,y)$ sujeto a $g(x,y)=0$ (con $\nabla g \neq \vec{0}$):
  - **Función lagrangiana:** $\mathcal{L}(x,y,\lambda) = f(x,y) - \lambda\,g(x,y)$ (o $+\lambda g$).
  - **Sistema necesario:** $\nabla f = \lambda \nabla g$ y $g(x,y)=0$.
  - **Clasificación (2 variables, 1 restricción):**
    - *Método 1 (Hessiano orlado):* $\bar{H} = \det\begin{pmatrix} 0 & g_x & g_y \\ g_x & \mathcal{L}_{xx} & \mathcal{L}_{xy} \\ g_y & \mathcal{L}_{xy} & \mathcal{L}_{yy} \end{pmatrix}$. Si $\bar{H} < 0 \implies$ **mínimo condicionado**; si $\bar{H} > 0 \implies$ **máximo condicionado**; si $\bar{H} = 0 \implies$ no decide.
    - *Método 2 (2.ª diferencial restringida):* evaluar $d^2\mathcal{L}(h,k) = \mathcal{L}_{xx}h^2 + 2\mathcal{L}_{xy}hk + \mathcal{L}_{yy}k^2$ para $(h,k)\neq(0,0)$ que cumplan $g_x h + g_y k = 0$. Si $d^2\mathcal{L} > 0 \implies$ mínimo; si $< 0 \implies$ máximo.
    - *Método 3 (Weierstrass):* si el conjunto $g(x,y)=0$ es **cerrado y acotado (compacto)** y $f$ continua, alcanza máximo y mínimo absolutos: basta evaluar $f$ en todos los puntos críticos (y donde $\nabla g = \vec{0}$).

---

## Unidad 6 — Ecuaciones Diferenciales de Primer Orden

- **Teorema de Existencia y Unicidad (Picard-Lindelöf):** para $y' = f(x,y)$, $y(x_0) = y_0$: si $f$ y $\frac{\partial f}{\partial y}$ son continuas en un rectángulo abierto $R$ que contiene a $(x_0, y_0)$, existe una **única** solución en un intervalo abierto $(x_0-\delta, x_0+\delta)$.
- **Variables separables:** $y' = g(x)h(y) \implies \int \frac{dy}{h(y)} = \int g(x)\,dx + C$ *(¡chequear soluciones singulares $h(y)=0$!)*.
- **EDO lineal de 1.º orden (forma normal):**
  $$y' + P(x)\,y = Q(x)$$
  - **Factor integrante:** $\mu(x) = e^{\int P(x)\,dx}$ (sin constante).
  - **Solución general:** $y(x) = \frac{1}{\mu(x)}\left(\int \mu(x)\,Q(x)\,dx + C\right)$ *(equivale a $y = y_h + y_p$)*.
  - **Intervalo maximal de solución:** mayor intervalo abierto que contiene a $x_0$ donde $P(x)$ y $Q(x)$ son continuas.
- **EDO total exacta:** $M(x,y)\,dx + N(x,y)\,dy = 0$:
  - **Condición de exactitud** (en región simplemente conexa, $M,N \in C^1$): $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$.
  - **Solución implícita:** $U(x,y) = C$, donde $U_x = M$ y $U_y = N$.
- **Trayectorias ortogonales** a una familia $F(x,y,C)=0$: (1) derivar y eliminar $C$ para obtener $y' = f(x,y)$; (2) reemplazar $y'$ por $-\frac{1}{y'}$; (3) resolver la nueva EDO.

---

## Unidad 7 — Integrales Dobles Cartesianas

- **Teorema de Fubini:** si $f$ es continua en el rectángulo $R = [a,b]\times[c,d]$:
  $$\iint_R f(x,y)\,dA = \int_a^b \left(\int_c^d f(x,y)\,dy\right)dx = \int_c^d \left(\int_a^b f(x,y)\,dx\right)dy$$
- **Región Tipo I (verticalmente simple):** $D = \{(x,y) : a \le x \le b,\; g_1(x) \le y \le g_2(x)\}$:
  $$\iint_D f(x,y)\,dA = \int_a^b \int_{g_1(x)}^{g_2(x)} f(x,y)\,dy\,dx$$
- **Región Tipo II (horizontalmente simple):** $D = \{(x,y) : c \le y \le d,\; h_1(y) \le x \le h_2(y)\}$:
  $$\iint_D f(x,y)\,dA = \int_c^d \int_{h_1(y)}^{h_2(y)} f(x,y)\,dx\,dy$$
- **Aplicaciones geométricas:**
  - **Área de $D$:** $\operatorname{Area}(D) = \iint_D 1\,dA$.
  - **Volumen bajo $z = f(x,y) \ge 0$ sobre $D$:** $V = \iint_D f(x,y)\,dA$.
  - **Volumen entre dos superficies** $z_{\text{piso}}(x,y) \le z \le z_{\text{techo}}(x,y)$ sobre $D$:
    $$V = \iint_D \big(z_{\text{techo}}(x,y) - z_{\text{piso}}(x,y)\big)\,dA$$
- **Regla de oro para cambio de orden:** (1) leer desigualdades de los límites actuales, (2) graficar la región $D$ con vértices e intersecciones exactas, (3) barrer en la dirección opuesta (dividiendo en subregiones $D_1 \cup D_2$ si cambia la frontera).
