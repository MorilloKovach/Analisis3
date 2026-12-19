# Banco de Ejercicios Teóricos, Demostraciones y Contraejemplos — AM3 (3639)

Este material cubre el tipo de preguntas conceptuales que se evalúan en **parciales**, en el **Coloquio del TP de Función Implícita** y en los **Exámenes Finales / Libres** de UNLaM.

---

## Parte I — 25 Verdadero o Falso (con justificación rigurosa)

> **Consejo de estudio:** Intentá responder cada enunciado tapando la respuesta. Recordá la regla matemática: una afirmación **VERDADERA** se justifica con un teorema o demostración; una **FALSA** se refuta con un **contraejemplo concreto** (o señalando exactamente la hipótesis que falta).

---

### Unidad 1 — Topología y Funciones

**1.** *Si $A \subseteq \mathbb{R}^2$ no es un conjunto abierto, entonces $A$ es un conjunto cerrado.*
- **Respuesta: FALSO.**
- **Justificación:** Existen conjuntos que no son ni abiertos ni cerrados. Por ejemplo, $A = \{(x,y) \in \mathbb{R}^2 : 1 \le x^2 + y^2 < 4\}$. El punto $(1,0) \in A$ es punto frontera (no interior), luego $A$ no es abierto. El punto $(2,0) \in \partial A$ no pertenece a $A$, luego $A$ no es cerrado.

**2.** *Dos curvas de nivel de un mismo campo escalar $f(x,y)$ correspondientes a niveles distintos $k_1 \neq k_2$ pueden cortarse en un punto interior del dominio.*
- **Respuesta: FALSO.**
- **Justificación:** Si existiera $P_0 \in C_{k_1} \cap C_{k_2}$, entonces por definición $f(P_0) = k_1$ y $f(P_0) = k_2$, lo cual contradice la unicidad de imagen de una función al ser $k_1 \neq k_2$.

**3.** *Si $f(x) = x^2$ y $g(u,v) = \sqrt{u - v}$, entonces el dominio de la composición $h = f \circ g$ es todo $\mathbb{R}^2$.*
- **Respuesta: FALSO.**
- **Justificación:** Aunque algebraicamente $(f \circ g)(u,v) = (\sqrt{u-v})^2 = u - v$, el dominio de una composición exige $(u,v) \in D_g$ y $g(u,v) \in D_f$. Como $D_g = \{(u,v) \in \mathbb{R}^2 : u \ge v\}$, el dominio de $h$ es el semiplano cerrado $u \ge v$, no todo $\mathbb{R}^2$.

---

### Unidad 2 — Límite y Continuidad

**4.** *Si los dos límites iterados de $f(x,y)$ en $(0,0)$ existen y valen ambos $0$, entonces $\lim_{(x,y)\to(0,0)} f(x,y) = 0$.*
- **Respuesta: FALSO.**
- **Justificación:** Contraejemplo: $f(x,y) = \frac{xy}{x^2+y^2}$. Ambos iterados dan $0$: $\lim_{x\to 0}(\lim_{y\to 0} \frac{xy}{x^2+y^2}) = \lim_{x\to 0} 0 = 0$ y análogamente el otro. Pero por la recta $y = x$, $\lim_{x\to 0}\frac{x^2}{2x^2} = \frac{1}{2} \neq 0$, luego el límite doble no existe.

**5.** *Si para toda recta $y = mx$ que pasa por el origen se cumple $\lim_{x\to 0} f(x, mx) = L$ (y también por $x = 0$), entonces el límite doble en $(0,0)$ existe y vale $L$.*
- **Respuesta: FALSO.**
- **Justificación:** Contraejemplo clásico: $f(x,y) = \frac{x^2 y}{x^4 + y^2}$. Por $x = 0$ da $0$; por $y = mx$ da $\lim_{x\to 0}\frac{mx}{x^2+m^2} = 0$ para todo $m \in \mathbb{R}$. Sin embargo, por la parábola $y = x^2$ da $\lim_{x\to 0}\frac{x^4}{2x^4} = \frac{1}{2} \neq 0$. El límite doble no existe.

**6.** *Si existe el límite doble $\lim_{(x,y)\to(0,0)} f(x,y) = L$, entonces necesariamente existen ambos límites iterados en $(0,0)$.*
- **Respuesta: FALSO.**
- **Justificación:** Para que existan los iterados es necesario además que existan los límites internos en un entorno reducido. Contraejemplo: $f(x,y) = x\operatorname{sen}(1/y) + y\operatorname{sen}(1/x)$ (definida donde $xy \neq 0$). Se cumple $|f(x,y)| \le |x| + |y| \to 0$, así que el límite doble es $0$. Pero para $x \neq 0$ fijo, $\lim_{y\to 0} x\operatorname{sen}(1/y)$ no existe, por lo que los iterados no existen.

**7.** *Si $f(x,y)$ es continua en $(x_0, y_0)$, entonces las funciones parciales $g(x) = f(x, y_0)$ y $h(y) = f(x_0, y)$ son continuas en $x_0$ y $y_0$ respectivamente. ¿Vale la recíproca?*
- **Respuesta: La directa es VERDADERA; la recíproca es FALSA.**
- **Justificación:** Si $f$ es continua en $(x_0, y_0)$, el límite doble vale $f(x_0, y_0)$ por toda trayectoria, en particular por las rectas $y = y_0$ y $x = x_0$. Para la recíproca, el contraejemplo es $f(x,y) = \frac{xy}{x^2+y^2}$ si $(x,y)\neq(0,0)$ y $f(0,0)=0$: sobre los ejes $f(x,0) \equiv 0$ y $f(0,y) \equiv 0$ (continuas), pero $f$ no es continua en $(0,0)$.

---

### Unidad 3 — Diferenciabilidad, Gradiente y Regla de la Cadena

**8.** *Si existen las derivadas parciales $f_x(x_0, y_0)$ y $f_y(x_0, y_0)$, entonces $f$ es continua en $(x_0, y_0)$.*
- **Respuesta: FALSO.**
- **Justificación:** Contraejemplo: $f(x,y) = \frac{xy}{x^2+y^2}$ si $(x,y)\neq(0,0)$, $f(0,0)=0$. Por definición, $f_x(0,0) = \lim_{h\to 0}\frac{f(h,0)-0}{h} = 0$ y $f_y(0,0) = 0$. Existen ambas parciales, pero $f$ ni siquiera es continua en $(0,0)$.

**9.** *Si $f$ es continua en $(x_0, y_0)$ y existen $f_x(x_0, y_0)$ y $f_y(x_0, y_0)$, entonces $f$ es diferenciable en $(x_0, y_0)$.*
- **Respuesta: FALSO.**
- **Justificación:** Contraejemplo: $f(x,y) = \sqrt{|xy|}$ en $(0,0)$ (o $f(x,y) = \frac{x^2 y}{x^2+y^2}$ con $f(0,0)=0$). Es continua en $(0,0)$ porque $\sqrt{|xy|} \le \sqrt{\frac{x^2+y^2}{2}} \to 0$, y $f_x(0,0) = f_y(0,0) = 0$. Pero el límite de diferenciabilidad en $(0,0)$ es $\lim_{(h,k)\to(0,0)} \frac{\sqrt{|hk|}}{\sqrt{h^2+k^2}}$, que por $k = h$ da $\frac{1}{\sqrt{2}} \neq 0$. No es diferenciable.

**10.** *Si existen todas las derivadas direccionales $D_{\hat{u}} f(P_0)$ para todo versor $\hat{u}$, entonces $f$ es diferenciable (o al menos continua) en $P_0$.*
- **Respuesta: FALSO.**
- **Justificación:** Incluso la existencia de *todas* las direccionales no implica ni continuidad ni diferenciabilidad. Contraejemplo: $f(x,y) = \frac{x^2 y}{x^4 + y^2}$ si $(x,y)\neq(0,0)$, $f(0,0)=0$. Para cualquier versor $\hat{u}=(u_1, u_2)$:
  - si $u_2 = 0$: $D_{(u_1,0)}f(0,0) = 0$;
  - si $u_2 \neq 0$: $D_{\hat{u}}f(0,0) = \lim_{h\to 0}\frac{h^3 u_1^2 u_2}{h(h^4 u_1^4 + h^2 u_2^2)} = \lim_{h\to 0}\frac{u_1^2 u_2}{h^2 u_1^4 + u_2^2} = \frac{u_1^2}{u_2}$.
  Existen **todas** las derivadas direccionales, pero $f$ no es continua (por $y = x^2$ tiende a $1/2 \neq 0$) y por ende tampoco diferenciable.

**11.** *Si $f$ es diferenciable en $P_0$, entonces sus derivadas parciales $f_x$ y $f_y$ son necesariamente continuas en $P_0$.*
- **Respuesta: FALSO.**
- **Justificación:** $f \in C^1$ es condición **suficiente**, pero no necesaria. Contraejemplo: $f(x,y) = (x^2+y^2)\operatorname{sen}\left(\frac{1}{\sqrt{x^2+y^2}}\right)$ si $(x,y)\neq(0,0)$, $f(0,0)=0$. Se verifica $f_x(0,0)=f_y(0,0)=0$, y el cociente de diferenciabilidad es $\frac{(h^2+k^2)\operatorname{sen}(1/\sqrt{h^2+k^2})}{\sqrt{h^2+k^2}} = \sqrt{h^2+k^2}\operatorname{sen}(\dots) \to 0$, por lo que **es diferenciable en $(0,0)$**. Sin embargo, para $(x,y)\neq(0,0)$, $f_x(x,y) = 2x\operatorname{sen}(1/r) - \frac{x}{r}\cos(1/r)$, que oscila y no tiene límite en $(0,0)$: $f_x$ no es continua en $(0,0)$.

**12.** *Si $f$ es diferenciable en $P_0$ y $D_{\hat{u}} f(P_0) = 0$ para dos direcciones linealmente independientes $\hat{u}$ y $\hat{v}$, entonces $\nabla f(P_0) = \vec{0}$.*
- **Respuesta: VERDADERO.**
- **Justificación:** Por diferenciabilidad, $\nabla f(P_0)\cdot \hat{u} = 0$ y $\nabla f(P_0)\cdot \hat{v} = 0$. Como $\hat{u}, \hat{v}$ forman una base de $\mathbb{R}^2$, cualquier vector $\vec{w} = \alpha \hat{u} + \beta \hat{v}$ cumple $\nabla f(P_0)\cdot \vec{w} = 0$. En particular, tomando $\vec{w} = \nabla f(P_0)$ resulta $\|\nabla f(P_0)\|^2 = 0 \implies \nabla f(P_0) = \vec{0}$.

**13.** *Si $f$ es diferenciable en $P_0$ con $\nabla f(P_0) = (3, -4)$, entonces existe un versor $\hat{u}$ tal que $D_{\hat{u}} f(P_0) = 6$.*
- **Respuesta: FALSO.**
- **Justificación:** Por Cauchy-Schwarz, $|D_{\hat{u}} f(P_0)| = |\nabla f(P_0)\cdot \hat{u}| \le \|\nabla f(P_0)\|\,\|\hat{u}\| = \sqrt{3^2 + (-4)^2} = 5$. El valor máximo posible de una derivada direccional en $P_0$ es $5$, nunca $6$.

**14.** *Para una curva parametrizada suave $\vec{r}(t)$ tal que $\|\vec{r}(t)\| = R$ (constante) para todo $t$, el vector velocidad $\vec{r}'(t)$ es siempre perpendicular al vector posición $\vec{r}(t)$.*
- **Respuesta: VERDADERO.**
- **Justificación:** Como $\|\vec{r}(t)\|^2 = \vec{r}(t)\cdot \vec{r}(t) = R^2$, derivando ambos miembros respecto de $t$ por la regla del producto escalar: $2\,\vec{r}(t)\cdot \vec{r}'(t) = 0 \implies \vec{r}(t)\cdot \vec{r}'(t) = 0$, es decir $\vec{r}'(t) \perp \vec{r}(t)$.

---

### Unidad 4 — Funciones Implícitas

**15.** *Si $F(x, y) \in C^1(\mathbb{R}^2)$, $F(x_0, y_0) = 0$ y $F_y(x_0, y_0) = 0$, entonces es imposible que la ecuación $F(x,y)=0$ defina a $y$ como función derivable de $x$ en un entorno de $x_0$.*
- **Respuesta: FALSO.** *(¡Pregunta clásica de Coloquio!)*
- **Justificación:** El Teorema de la Función Implícita da condiciones **suficientes**, no necesarias. Contraejemplo: $F(x, y) = (y - x)^3 = 0$ en $(0,0)$. Se cumple $F \in C^\infty$, $F(0,0) = 0$ y $F_y(0,0) = 3(0-0)^2 = 0$. Sin embargo, la ecuación equivale a $y = x$, que es perfectamente única y de clase $C^\infty$ en todo $\mathbb{R}$.

**16.** *Si $F(x,y,z) \in C^1(\mathbb{R}^3)$, $F(P_0) = 0$ y $F_z(P_0) \neq 0$, entonces la función implícita $z = \varphi(x,y)$ queda definida en todo $\mathbb{R}^2$.*
- **Respuesta: FALSO.**
- **Justificación:** El TFI es un resultado **estrictamente local**: garantiza existencia y unicidad en algún entorno abierto pequeño alrededor de $(x_0, y_0)$, no en todo $\mathbb{R}^2$. Ejemplo: $F(x,y,z) = x^2 + y^2 + z^2 - 1 = 0$ en $P_0 = (0,0,1)$ cumple $F_z(0,0,1) = 2 \neq 0$, pero $z = \sqrt{1 - x^2 - y^2}$ solo existe en $x^2 + y^2 \le 1$ (y es $C^1$ solo en el disco abierto $x^2 + y^2 < 1$).

**17.** *Si el sistema $F(x,y,z)=0,\; G(x,y,z)=0$ de clase $C^1$ pasa por $P_0$ y cumple $\nabla F(P_0) \times \nabla G(P_0) = (0, 2, -1)$, entonces el TFI garantiza que se pueden despejar localmente $y = y(x)$ y $z = z(x)$ cerca de $P_0$.*
- **Respuesta: FALSO.**
- **Justificación:** Recordemos que la primera componente de $\nabla F(P_0) \times \nabla G(P_0)$ es exactamente el determinante Jacobiano $\frac{\partial(F,G)}{\partial(y,z)}\big|_{P_0}$. Como vale $0$, el TFI **no** aplica para despejar $(y,z)$ en función de $x$. En cambio, como la segunda componente es $2 \neq 0$ ($\frac{\partial(F,G)}{\partial(x,z)} = -2 \neq 0$), sí garantiza despejar $(x,z)$ en función de $y$ (y también $(x,y)$ en función de $z$, pues la tercera componente es $-1 \neq 0$).

---

### Unidad 5 — Taylor y Extremos

**18.** *Para toda función $f(x,y)$ cuyas derivadas parciales segundas $f_{xy}$ y $f_{yx}$ existen en $P_0$, vale $f_{xy}(P_0) = f_{yx}(P_0)$.*
- **Respuesta: FALSO.**
- **Justificación:** Falta la hipótesis de **continuidad** de las derivadas cruzadas del Teorema de Schwarz. Contraejemplo clásico (Peano): $f(x,y) = xy\frac{x^2-y^2}{x^2+y^2}$ si $(x,y)\neq(0,0)$ y $f(0,0)=0$, que cumple $f_{xy}(0,0) = -1 \neq 1 = f_{yx}(0,0)$.

**19.** *Si $f \in C^2(\mathbb{R}^2)$, $\nabla f(P_0) = \vec{0}$ y el determinante Hessiano es $H(P_0) = 0$, entonces $P_0$ es un punto de ensilladura.*
- **Respuesta: FALSO.**
- **Justificación:** Cuando $H(P_0) = 0$, el criterio del Hessiano **no decide**. Puede ser mínimo local ($f(x,y) = x^4 + y^4$ en $(0,0)$), máximo local ($f(x,y) = -x^4 - y^4$ en $(0,0)$) o silla ($f(x,y) = x^3 + y^3$ en $(0,0)$).

**20.** *Todo punto donde $f \in C^1(\mathbb{R}^2)$ cumple $\nabla f(P_0) = \vec{0}$ es un máximo o mínimo local.*
- **Respuesta: FALSO.**
- **Justificación:** $\nabla f(P_0) = \vec{0}$ es condición **necesaria**, no suficiente. Contraejemplo: $f(x,y) = x^2 - y^2$ en $(0,0)$ tiene $\nabla f(0,0) = (0,0)$ pero es un punto de ensilladura.

**21.** *Al aplicar Multiplicadores de Lagrange para optimizar $f(x,y)$ sujeto a $g(x,y)=0$, todo extremo condicionado $P_0$ satisface $\nabla f(P_0) = \lambda \nabla g(P_0)$ para algún $\lambda \in \mathbb{R}$.*
- **Respuesta: FALSO.**
- **Justificación:** Falta la hipótesis de **regularidad de la ligadura**: $\nabla g(P_0) \neq \vec{0}$. Contraejemplo: minimizar $f(x,y) = x$ sujeto a la cúspide $g(x,y) = y^2 - x^3 = 0$. Como $x^3 = y^2 \ge 0$, el mínimo absoluto ocurre en $P_0 = (0,0)$. Allí $\nabla f(0,0) = (1, 0)$ y $\nabla g(0,0) = (0, 0)$, por lo que NO existe ningún $\lambda \in \mathbb{R}$ tal que $(1,0) = \lambda(0,0)$.

---

### Unidad 6 — Ecuaciones Diferenciales

**22.** *Si $y_1(x)$ e $y_2(x)$ son soluciones de la EDO lineal no homogénea $y' + P(x)y = Q(x)$ (con $Q \not\equiv 0$), entonces $y_1(x) + y_2(x)$ también es solución de la misma EDO.*
- **Respuesta: FALSO.**
- **Justificación:** Al sustituir $y_1 + y_2$: $(y_1 + y_2)' + P(x)(y_1 + y_2) = (y_1' + Py_1) + (y_2' + Py_2) = Q(x) + Q(x) = 2Q(x) \neq Q(x)$. En cambio, la **diferencia** $y_1 - y_2$ sí es solución de la ecuación **homogénea** asociada $y' + P(x)y = 0$.

**23.** *El problema de valor inicial $y' = \sqrt{|y|}$, $y(0) = 0$ tiene solución única en un entorno de $x = 0$.*
- **Respuesta: FALSO.**
- **Justificación:** Aquí $f(x,y) = \sqrt{|y|}$ es continua en $\mathbb{R}^2$, pero $\frac{\partial f}{\partial y}$ no existe en $y = 0$, por lo que **no** se cumplen las hipótesis de unicidad de Picard-Lindelöf. De hecho, tanto $y_1(x) \equiv 0$ como $y_2(x) = \begin{cases} x^2/4 & x \ge 0 \\ 0 & x < 0 \end{cases}$ son dos soluciones distintas del mismo PVI.

---

### Unidad 7 — Integrales Dobles

**24.** *Si $f(x,y) \ge 0$ es continua en $D$ y $\iint_D f(x,y)\,dA = 0$ con $\operatorname{Area}(D) > 0$, entonces $f(x,y) = 0$ en todo punto de $D$.*
- **Respuesta: VERDADERO** (asumiendo $D$ es la clausura de su interior, como una región Tipo I/II estándar).
- **Justificación:** Por absurdo, si existiera $P_0 \in \operatorname{int}(D)$ con $f(P_0) = c > 0$, por continuidad existiría un pequeño cuadrado $Q \subseteq D$ alrededor de $P_0$ donde $f(x,y) \ge c/2$. Por monotonía y no negatividad: $\iint_D f\,dA \ge \iint_Q \frac{c}{2}\,dA = \frac{c}{2}\operatorname{Area}(Q) > 0$, contradicción.

**25.** *Para toda función continua $f(x,y)$ y toda región $D$, siempre se cumple que $\int_a^b \int_{g_1(x)}^{g_2(x)} f(x,y)\,dy\,dx = \int_{g_1(x)}^{g_2(x)} \int_a^b f(x,y)\,dx\,dy$.*
- **Respuesta: FALSO.**
- **Justificación:** En una integral iterada los límites exteriores **deben ser constantes**. El intercambio mecánico de integrales solo es válido cuando los 4 límites son constantes (un rectángulo, por Fubini). Sobre una región general $D$, cambiar el orden exige graficar $D$ y re-expresar los límites de $x$ en función de $y$ y los de $y$ entre constantes.

---

## Parte II — 10 Demostraciones Clave (Final y Coloquio)

### Demostración 1: Toda función diferenciable en $P_0$ es continua en $P_0$
**Hipótesis:** $f$ es diferenciable en $P_0 = (x_0, y_0)$.  
**Tesis:** $\lim_{(h,k)\to(0,0)} f(x_0+h, y_0+k) = f(x_0, y_0)$.

**Demostración:**
Por definición de diferenciabilidad, para $(h, k) \neq (0,0)$ podemos escribir:
$$f(x_0+h, y_0+k) - f(x_0, y_0) = f_x(P_0)\,h + f_y(P_0)\,k + \frac{f(x_0+h, y_0+k) - f(P_0) - f_x(P_0)h - f_y(P_0)k}{\sqrt{h^2+k^2}}\cdot \sqrt{h^2+k^2}$$
Tomando límite cuando $(h, k) \to (0, 0)$:
- $f_x(P_0)\,h \to 0$ y $f_y(P_0)\,k \to 0$.
- El cociente tiende a $0$ (por hipótesis de diferenciabilidad) y $\sqrt{h^2+k^2} \to 0$, luego su producto tiende a $0$.

Por álgebra de límites: $\lim_{(h,k)\to(0,0)} [f(x_0+h, y_0+k) - f(x_0, y_0)] = 0$, es decir $\lim_{(x,y)\to P_0} f(x,y) = f(P_0)$. $\blacksquare$

---

### Demostración 2: Si $f$ es diferenciable en $P_0$, existe $D_{\hat{u}} f(P_0) = \nabla f(P_0)\cdot \hat{u}$ para todo versor $\hat{u}$
**Hipótesis:** $f$ diferenciable en $P_0 = (x_0, y_0)$ y $\hat{u} = (u_1, u_2)$ con $\|\hat{u}\| = \sqrt{u_1^2 + u_2^2} = 1$.  
**Tesis:** $D_{\hat{u}} f(P_0) = f_x(P_0)u_1 + f_y(P_0)u_2$.

**Demostración:**
Por diferenciabilidad, con $(h, k) = (t u_1, t u_2)$ (notemos que $\sqrt{(t u_1)^2 + (t u_2)^2} = |t|\,\|\hat{u}\| = |t|$):
$$f(x_0 + t u_1, y_0 + t u_2) - f(x_0, y_0) = f_x(P_0)(t u_1) + f_y(P_0)(t u_2) + \varepsilon(t u_1, t u_2)\,|t|$$
donde $\lim_{t\to 0}\varepsilon(t u_1, t u_2) = 0$. Dividiendo por $t \neq 0$:
$$\frac{f(P_0 + t\hat{u}) - f(P_0)}{t} = f_x(P_0)u_1 + f_y(P_0)u_2 + \varepsilon(t u_1, t u_2)\cdot \frac{|t|}{t}$$
Como $\left|\frac{|t|}{t}\right| = 1$ (acotada) y $\varepsilon(t\hat{u}) \to 0$, el último término tiende a $0$ cuando $t \to 0$. Luego:
$$D_{\hat{u}} f(P_0) = \lim_{t\to 0}\frac{f(P_0 + t\hat{u}) - f(P_0)}{t} = f_x(P_0)u_1 + f_y(P_0)u_2 = \nabla f(P_0)\cdot \hat{u}. \quad \blacksquare$$

---

### Demostración 3: Condición suficiente de diferenciabilidad ($f \in C^1 \implies f$ diferenciable)
**Hipótesis:** $f_x$ y $f_y$ existen en un entorno $B(P_0, r)$ y son continuas en $P_0 = (x_0, y_0)$.  
**Tesis:** $f$ es diferenciable en $P_0$.

**Demostración:**
Para $(h, k)$ pequeño tal que $(x_0+h, y_0+k) \in B(P_0, r)$, sumamos y restamos $f(x_0, y_0 + k)$:
$$\Delta f = \underbrace{\big[f(x_0+h, y_0+k) - f(x_0, y_0+k)\big]}_{\text{varía solo } x} + \underbrace{\big[f(x_0, y_0+k) - f(x_0, y_0)\big]}_{\text{varía solo } y}$$
Aplicamos el **Teorema del Valor Medio (Lagrange)** en 1 variable a cada corchete:
- $\exists c_1$ entre $x_0$ y $x_0+h$ tal que $f(x_0+h, y_0+k) - f(x_0, y_0+k) = f_x(c_1, y_0+k)\,h$.
- $\exists c_2$ entre $y_0$ y $y_0+k$ tal que $f(x_0, y_0+k) - f(x_0, y_0) = f_y(x_0, c_2)\,k$.

Sustituimos en el cociente de diferenciabilidad:
$$\frac{\Delta f - f_x(P_0)h - f_y(P_0)k}{\sqrt{h^2+k^2}} = \big[f_x(c_1, y_0+k) - f_x(P_0)\big]\frac{h}{\sqrt{h^2+k^2}} + \big[f_y(x_0, c_2) - f_y(P_0)\big]\frac{k}{\sqrt{h^2+k^2}}$$
Cuando $(h, k) \to (0,0)$, se tiene $(c_1, y_0+k) \to P_0$ y $(x_0, c_2) \to P_0$. Como $f_x$ y $f_y$ son **continuas en $P_0$**, ambos corchetes tienden a $0$, mientras que $\left|\frac{h}{\sqrt{h^2+k^2}}\right| \le 1$ y $\left|\frac{k}{\sqrt{h^2+k^2}}\right| \le 1$ están acotados. Por propiedad de "cero por acotada", el límite total es $0$. $\blacksquare$

---

### Demostración 4: Dirección de máximo crecimiento y perpendicularidad del gradiente a curvas/superficies de nivel
1. **Máximo crecimiento:** Sea $f$ diferenciable en $P_0$ con $\nabla f(P_0) \neq \vec{0}$. Para todo versor $\hat{u}$ ($\|\hat{u}\|=1$):
   $$D_{\hat{u}} f(P_0) = \nabla f(P_0)\cdot \hat{u} = \|\nabla f(P_0)\|\cdot 1 \cdot \cos\theta$$
   Como $-1 \le \cos\theta \le 1$, el valor máximo es $+\|\nabla f(P_0)\|$ y se alcanza únicamente cuando $\cos\theta = 1$ ($\theta = 0$), es decir $\hat{u} = \frac{\nabla f(P_0)}{\|\nabla f(P_0)\|}$.
2. **Perpendicularidad al conjunto de nivel:** Sea $S_k = \{X : f(X) = k\}$ la superficie de nivel por $P_0$ y sea $\vec{r}(t)$ cualquier curva suave contenida en $S_k$ con $\vec{r}(t_0) = P_0$. Entonces la composición $g(t) = f(\vec{r}(t)) = k$ es constante para todo $t$. Derivando en $t_0$ por Regla de la Cadena (Caso I):
   $$0 = g'(t_0) = \nabla f(\vec{r}(t_0)) \cdot \vec{r}'(t_0) = \nabla f(P_0) \cdot \vec{r}'(t_0)$$
   Luego $\nabla f(P_0)$ es ortogonal al vector tangente $\vec{r}'(t_0)$ de **toda** curva en $S_k$ que pase por $P_0$; es decir, $\nabla f(P_0)$ es normal a $S_k$ en $P_0$. $\blacksquare$

---

### Demostración 5: Fórmulas de derivación implícita (1 ecuación y sistema $2\times 2$)
- **Para $F(x, y, z) = 0$ con $z = \varphi(x, y)$ garantizada por el TFI ($F_z(P_0) \neq 0$):**
  Definimos la función compuesta $h(x, y) = F(x, y, \varphi(x, y)) \equiv 0$ en un entorno $V$ de $(x_0, y_0)$. Aplicando la Regla de la Cadena respecto de $x$ (con $y$ constante):
  $$0 = \frac{\partial h}{\partial x} = F_x\cdot 1 + F_y\cdot 0 + F_z\cdot \frac{\partial \varphi}{\partial x} \implies \frac{\partial \varphi}{\partial x} = -\frac{F_x}{F_z}$$
  Análogamente derivando respecto de $y$: $0 = F_y + F_z \frac{\partial \varphi}{\partial y} \implies \frac{\partial \varphi}{\partial y} = -\frac{F_y}{F_z}$.
- **Para el sistema $F(x,y,z)=0, G(x,y,z)=0$ con $y=y(x), z=z(x)$ y $J = \frac{\partial(F,G)}{\partial(y,z)} \neq 0$:**
  Derivando ambas identidades $F(x, y(x), z(x)) \equiv 0$ y $G(x, y(x), z(x)) \equiv 0$ respecto de $x$ por Regla de la Cadena Caso I:
  $$\begin{cases} F_y y' + F_z z' = -F_x \\ G_y y' + G_z z' = -G_x \end{cases}$$
  Por la Regla de Cramer (válida pues $\det \begin{pmatrix} F_y & F_z \\ G_y & G_z \end{pmatrix} = \frac{\partial(F,G)}{\partial(y,z)} \neq 0$):
  $$y' = \frac{\begin{vmatrix} -F_x & F_z \\ -G_x & G_z \end{vmatrix}}{J} = -\frac{\frac{\partial(F,G)}{\partial(x,z)}}{\frac{\partial(F,G)}{\partial(y,z)}}, \qquad z' = \frac{\begin{vmatrix} F_y & -F_x \\ G_y & -G_x \end{vmatrix}}{J} = -\frac{\frac{\partial(F,G)}{\partial(y,x)}}{\frac{\partial(F,G)}{\partial(y,z)}}. \quad \blacksquare$$

---

### Demostración 6: Condición necesaria de extremo local interior (Teorema de Fermat)
**Hipótesis:** $f$ tiene un extremo local (por ej. máximo) en un punto interior $P_0 = (x_0, y_0) \in \operatorname{int}(D)$ y existen $f_x(P_0)$ y $f_y(P_0)$.  
**Tesis:** $f_x(P_0) = 0$ y $f_y(P_0) = 0$.

**Demostración:**
Como $P_0$ es interior, existe $r > 0$ tal que $B(P_0, r) \subseteq D$ y $f(x,y) \le f(x_0, y_0)$ en $B(P_0, r)$. Definimos la función de una variable $\alpha(x) = f(x, y_0)$ para $x \in (x_0 - r, x_0 + r)$. Entonces $\alpha$ alcanza un máximo local en el punto interior $x_0$ y es derivable allí con $\alpha'(x_0) = f_x(x_0, y_0)$. Por el Teorema de Fermat en una variable, $\alpha'(x_0) = 0 \implies f_x(P_0) = 0$. Análogamente, con $\beta(y) = f(x_0, y)$, resulta $f_y(P_0) = 0$. $\blacksquare$

---

### Demostración 7: Teorema de los Multiplicadores de Lagrange (en $\mathbb{R}^2$ usando el TFI)
**Hipótesis:** $f, g \in C^1(U)$, $P_0 = (x_0, y_0)$ es extremo local de $f$ restringida a $g(x,y) = 0$ y $\nabla g(P_0) \neq \vec{0}$.  
**Tesis:** $\exists \lambda \in \mathbb{R}$ tal que $\nabla f(P_0) = \lambda \nabla g(P_0)$.

**Demostración:**
Como $\nabla g(P_0) = (g_x(P_0), g_y(P_0)) \neq (0,0)$, al menos una componente es no nula. Supongamos $g_y(P_0) \neq 0$ (si $g_x(P_0) \neq 0$, el argumento es idéntico despejando $x(y)$).
Por el **Teorema de la Función Implícita** aplicado a $g(x,y)=0$, existe una única función $y = \varphi(x) \in C^1$ en un entorno $I$ de $x_0$ tal que $\varphi(x_0) = y_0$, $g(x, \varphi(x)) = 0$ y $\varphi'(x_0) = -\frac{g_x(P_0)}{g_y(P_0)}$.
Como $P_0$ es extremo de $f$ sobre la curva $g=0$, la función de 1 variable $h(x) = f(x, \varphi(x))$ tiene un extremo local interior en $x_0$. Por Fermat y Regla de la Cadena:
$$0 = h'(x_0) = f_x(P_0) + f_y(P_0)\,\varphi'(x_0) = f_x(P_0) - f_y(P_0)\frac{g_x(P_0)}{g_y(P_0)}$$
Llamando $\lambda = \frac{f_y(P_0)}{g_y(P_0)} \in \mathbb{R}$, resulta inmediatamente $f_y(P_0) = \lambda g_y(P_0)$ y de la ecuación anterior $f_x(P_0) = \lambda g_x(P_0)$. Por lo tanto $\nabla f(P_0) = \lambda \nabla g(P_0)$. $\blacksquare$

*(¡Fijate qué conexión hermosa para un Final o Coloquio: la demostración de Lagrange usa directamente el Teorema de la Función Implícita de la Unidad 4!)*

---

### Demostración 8: Deducción de la fórmula del Factor Integrante para EDO lineal de 1.º orden
Sea $y' + P(x)y = Q(x)$ con $P, Q$ continuas en un intervalo $I$. Buscamos una función $\mu(x) \neq 0$ tal que multiplicar la ecuación por $\mu(x)$ convierta el miembro izquierdo en la derivada exacta de $\mu(x)y$:
$$\mu(x)y' + \mu(x)P(x)y = \frac{d}{dx}[\mu(x)y] = \mu(x)y' + \mu'(x)y$$
Comparando coeficientes de $y$, se requiere:
$$\mu'(x) = \mu(x)P(x) \implies \frac{\mu'(x)}{\mu(x)} = P(x) \implies \ln|\mu(x)| = \int P(x)\,dx$$
Tomando una solución positiva (constante de integración $0$), $\mu(x) = e^{\int P(x)\,dx} > 0$. Entonces $\frac{d}{dx}[\mu(x)y] = \mu(x)Q(x)$, e integrando: $\mu(x)y = \int \mu(x)Q(x)\,dx + C \implies y(x) = \frac{1}{\mu(x)}\left(\int \mu(x)Q(x)\,dx + C\right)$. $\blacksquare$

---

### Demostración 9: Condición necesaria de exactitud ($M_y = N_x$)
**Hipótesis:** $M(x,y)\,dx + N(x,y)\,dy = 0$ es total exacta en una región abierta $R$, con $M, N \in C^1(R)$.  
**Tesis:** $\frac{\partial M}{\partial y}(x,y) = \frac{\partial N}{\partial x}(x,y)$ en $R$.

**Demostración:**
Por definición de exactitud, existe $U(x,y)$ tal que $U_x = M$ y $U_y = N$ en $R$. Como $M, N \in C^1(R)$, existen y son continuas las derivadas segundas cruzadas $U_{xy} = \frac{\partial M}{\partial y}$ y $U_{yx} = \frac{\partial N}{\partial x}$ en $R$. Por el **Teorema de Schwarz**, $U_{xy} = U_{yx}$, por lo tanto $M_y = N_x$ en $R$. $\blacksquare$

---

### Demostración 10: Derivación de la fórmula de volumen y área desde la integral doble
Sea $E = \{(x,y,z) : (x,y) \in D,\; g(x,y) \le z \le f(x,y)\}$ con $f, g$ continuas en $D$. En cada subrectángulo elemental $R_{ij} \subseteq D$ de base $\Delta A_{ij}$, la columna del sólido sobre $R_{ij}$ tiene altura aproximada $h_{ij} = f(x_{ij}^*, y_{ij}^*) - g(x_{ij}^*, y_{ij}^*) \ge 0$, por lo que su volumen elemental es $\Delta V_{ij} \approx [f(x_{ij}^*, y_{ij}^*) - g(x_{ij}^*, y_{ij}^*)]\,\Delta A_{ij}$. Sumando y tomando límite cuando $\|P\| \to 0$ resulta $V(E) = \iint_D [f(x,y) - g(x,y)]\,dA$. Tomando el caso particular $f \equiv 1, g \equiv 0$, el prisma de base $D$ y altura $1$ tiene volumen numéricamente igual al área de su base: $\operatorname{Area}(D) = \iint_D 1\,dA$. $\blacksquare$

---

## Parte III — Los 8 Contraejemplos "Salvavidas" (para saber de memoria)

| # | Función $f(x,y)$ (con $f(0,0)=0$) | Qué cumple en $(0,0)$ | Qué **NO** cumple en $(0,0)$ | Qué afirmación falsa refuta |
| :---: | :--- | :--- | :--- | :--- |
| **1** | $\dfrac{xy}{x^2 + y^2}$ | Iterados $=0$; continua sobre ejes; $\exists f_x=f_y=0$ | No existe límite doble; no continua; no diferenciable | Iterados iguales $\not\Rightarrow$ límite doble; $\exists f_x, f_y \not\Rightarrow$ continua |
| **2** | $\dfrac{x^2 y}{x^4 + y^2}$ | Todos los radiales $=0$; existen **todas** las $D_{\hat{u}} f(0,0)$ | No existe límite doble (por $y=x^2$ da $1/2$); no continua | Radiales iguales $\not\Rightarrow$ límite doble; $\exists D_{\hat{u}}\;\forall \hat{u} \not\Rightarrow$ continua ni diferenciable |
| **3** | $\sqrt{|xy|}$ o $\dfrac{x^2 y}{x^2 + y^2}$ | **Continua** en $(0,0)$ y $\exists f_x=f_y=0$ (la 2.ª tiene todas las $D_{\hat{u}}$) | **No diferenciable** en $(0,0)$ | Continua + $\exists f_x, f_y$ (o $\exists D_{\hat{u}}$) $\not\Rightarrow$ diferenciable |
| **4** | $(x^2+y^2)\operatorname{sen}\!\left(\dfrac{1}{\sqrt{x^2+y^2}}\right)$ | **Diferenciable** en $(0,0)$ | $f_x, f_y$ **no continuas** en $(0,0)$ ($f \notin C^1$) | Diferenciable $\not\Rightarrow f \in C^1$ |
| **5** | $xy\dfrac{x^2 - y^2}{x^2 + y^2}$ | Existen $f_{xy}(0,0)=-1$ y $f_{yx}(0,0)=1$ | $f_{xy}(0,0) \neq f_{yx}(0,0)$ (no son continuas en $(0,0)$) | Existencia de cruzadas sin continuidad $\not\Rightarrow$ Schwarz |
| **6** | $x^4 + y^4$, $-x^4-y^4$, $x^3+y^3$ | $\nabla f(0,0)=\vec{0}$ y $H(0,0) = 0$ | Respectivamente: mínimo, máximo y silla | $H=0$ no implica silla (el criterio no decide) |
| **7** | $F(x,y) = (y - x)^3 = 0$ | $F(0,0)=0$, $F\in C^\infty$, **$F_y(0,0)=0$** | Igualmente despeja $y=x$ ($C^\infty$) | Hipótesis $F_y \neq 0$ del TFI es suficiente, no necesaria |
| **8** | $y' = y^{1/3},\; y(0) = 0$ | $f$ continua (existe solución) | $f_y$ discontinua en $y=0 \implies$ **infinitas** soluciones | Continuidad de $f$ sola no da unicidad en PVI |
