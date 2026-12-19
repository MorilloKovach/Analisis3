# Unidad 2 — Límite y Continuidad

> **Contenidos del programa oficial (3639):** Definición de límite doble y propiedades. Álgebra de límites. Límites radiales y por trayectorias curvas. Límites iterados, propiedades. Continuidad. Propiedades. Discontinuidades.

---

## 1. Definición de límite doble

Sea $f: D \subseteq \mathbb{R}^2 \to \mathbb{R}$ y sea $P_0 = (x_0, y_0)$ un **punto de acumulación** de $D$ (todo entorno reducido $B^*(P_0, r)$ contiene puntos de $D$). Decimos que el límite doble de $f(x,y)$ cuando $(x,y)$ tiende a $(x_0, y_0)$ es $L \in \mathbb{R}$, y escribimos:
$$\lim_{(x,y) \to (x_0, y_0)} f(x,y) = L$$
si y solo si:
$$\forall \varepsilon > 0,\; \exists \delta > 0 \text{ tal que } \forall (x,y) \in D:\quad 0 < \sqrt{(x - x_0)^2 + (y - y_0)^2} < \delta \implies |f(x,y) - L| < \varepsilon$$

### Diferencia crucial respecto de una variable (AM1 / AM2)
En $\mathbb{R}$, para acercarse a $x_0$ solo había **dos direcciones** (izquierda y derecha). En $\mathbb{R}^2$, existen **infinitas trayectorias** (rectas, parábolas, espirales, etc.) para acercarse a $(x_0, y_0)$. Para que exista el límite doble $L$, $f(x,y)$ debe tender a $L$ **simultáneamente por absolutamente todas las trayectorias posibles** (no basta con verificar algunas).

---

## 2. Propiedades y álgebra de límites

1. **Unicidad del límite:** Si $\lim_{(x,y)\to P_0} f(x,y)$ existe, es **único**.
2. **Álgebra de límites:** Si $\lim_{P\to P_0} f(P) = L_1$ y $\lim_{P\to P_0} g(P) = L_2$ (ambos finitos), entonces:
   - $\lim_{P\to P_0} [f(P) \pm g(P)] = L_1 \pm L_2$
   - $\lim_{P\to P_0} [c\cdot f(P)] = c\,L_1$ ($c \in \mathbb{R}$)
   - $\lim_{P\to P_0} [f(P)\cdot g(P)] = L_1 \cdot L_2$
   - $\lim_{P\to P_0} \frac{f(P)}{g(P)} = \frac{L_1}{L_2}$ si $L_2 \neq 0$
3. **Teorema de intercalación (Sándwich / Acotación):** Si en un entorno reducido de $P_0$ vale $g(x,y) \le f(x,y) \le h(x,y)$ y $\lim_{P\to P_0} g(P) = \lim_{P\to P_0} h(P) = L$, entonces $\lim_{P\to P_0} f(P) = L$.
   - *Corolario fundamental (cero por acotada):* Si $\lim_{P\to P_0} f(P) = 0$ y $g(P)$ está **acotada** en un entorno reducido de $P_0$ ($|g(P)| \le M$), entonces $\lim_{P\to P_0} f(P)\,g(P) = 0$.
4. **Límites de funciones vectoriales:** $\vec{F} = (F_1, \dots, F_m)$ tiene límite $\vec{L} = (L_1, \dots, L_m)$ en $P_0$ si y solo si cada componente $F_i$ tiene límite $L_i$ en $P_0$.

---

## 3. Límites iterados, radiales y por trayectorias curvas

Son herramientas fundamentales para **descartar la existencia** del límite doble o para **encontrar un candidato $L$**.

### A. Límites por trayectorias (restricción a curvas)
**Teorema:** Si $\lim_{(x,y)\to P_0} f(x,y) = L$, entonces para toda curva continua $\mathcal{C} \subseteq D$ que pase por $P_0$, el límite de $f$ restringido a $\mathcal{C}$ también existe y vale $L$.

**Contrarrecíproco (criterio de no existencia):**
- Si encontramos **dos trayectorias** que pasan por $P_0$ donde los límites dan **valores distintos**, o
- Si por una trayectoria el límite **no existe**,
entonces **$\nexists \lim_{(x,y)\to P_0} f(x,y)$**.

Tipos habituales de trayectorias hacia $(x_0, y_0)$:
- **Límites radiales (rectas):** $y - y_0 = m(x - x_0)$ (y también la recta vertical $x = x_0$). Si el resultado depende de la pendiente $m$, el límite doble **no existe**.
- **Trayectorias curvas:** parábolas $y - y_0 = k(x - x_0)^2$, cúbicas $y - y_0 = k(x - x_0)^3$, curvas $x - x_0 = k(y - y_0)^2$, etc.

> **⚠️ Error fatal de examen:** Que los límites radiales den el mismo valor (por ejemplo $0$) para **todas** las rectas $y = mx$ **NO garantiza** que el límite doble exista.
> *Contraejemplo clásico:* $f(x,y) = \frac{x^2 y}{x^4 + y^2}$ en $(0,0)$. Por toda recta $y = mx$: $\lim_{x\to 0}\frac{m x^3}{x^4 + m^2 x^2} = \lim_{x\to 0}\frac{mx}{x^2+m^2} = 0$. Pero por las parábolas $y = kx^2$: $\lim_{x\to 0}\frac{k x^4}{(1+k^2)x^4} = \frac{k}{1+k^2}$, que depende de $k$. Luego **no existe el límite doble**.

### B. Límites iterados (o sucesivos)
Se definen los dos límites iterados en $(x_0, y_0)$:
$$L_{12} = \lim_{x \to x_0} \left(\lim_{y \to y_0} f(x,y)\right), \qquad L_{21} = \lim_{y \to y_0} \left(\lim_{x \to x_0} f(x,y)\right)$$

**Teorema (relación entre límite doble e iterados):**
Si existe el límite doble $\lim_{(x,y)\to(x_0,y_0)} f(x,y) = L$, y además existen los límites internos $\lim_{y\to y_0} f(x,y)$ para todo $x$ en un entorno reducido de $x_0$ (y análogamente el otro), entonces existen ambos límites iterados y coinciden con $L$:
$$L_{12} = L_{21} = L$$

**Consecuencias prácticas clave:**
1. Si existen $L_{12}$ y $L_{21}$ y son **distintos** ($L_{12} \neq L_{21}$) $\implies$ **no existe el límite doble**.
2. Si $L_{12} = L_{21} = L$ $\implies$ **NO garantiza** que exista el límite doble (solo dice que, *si existiera*, debería valer $L$).
3. ¡Ojo! Puede existir el límite doble **sin que existan los iterados** (ej. $f(x,y) = x\operatorname{sen}(1/y) + y\operatorname{sen}(1/x)$ en $(0,0)$ tiene límite doble $0$, pero los límites internos no existen).

---

## 4. Cómo PROBAR que un límite doble SÍ existe

Cuando todos los caminos (iterados, rectas, curvas) sugieren el mismo candidato $L$, hay que **demostrar** que $\lim_{(x,y)\to P_0} |f(x,y) - L| = 0$. Herramientas principales:

### Herramienta 1: Desigualdades elementales de acotación (para $(x_0, y_0) = (0,0)$)
- $|x| \le \sqrt{x^2 + y^2}$ y $|y| \le \sqrt{x^2 + y^2}$
- $\frac{x^2}{x^2 + y^2} \le 1$ y $\frac{y^2}{x^2 + y^2} \le 1$
- $|xy| \le \frac{1}{2}(x^2 + y^2) \implies \frac{|xy|}{x^2 + y^2} \le \frac{1}{2}$ *(viene de $(|x|-|y|)^2 \ge 0$)*
- $|\operatorname{sen}(u)| \le |u|$ y $|\operatorname{sen}(u)| \le 1$, $|\cos(u)| \le 1$

### Herramienta 2: Coordenadas polares (con mucho cuidado)
Centradas en $(x_0, y_0)$: $x = x_0 + r\cos\theta$, $y = y_0 + r\operatorname{sen}\theta$, con $r = \sqrt{(x-x_0)^2+(y-y_0)^2} \to 0^+$.
**Teorema:** $\lim_{(x,y)\to(x_0,y_0)} f(x,y) = L$ si y solo si existe una función $g(r)$ **independiente de $\theta$** tal que:
$$|f(x_0 + r\cos\theta,\, y_0 + r\operatorname{sen}\theta) - L| \le g(r) \quad \forall \theta \in [0, 2\pi), \qquad \text{con } \lim_{r \to 0^+} g(r) = 0$$

> **⚠️ Trampa de polares:** Nunca concluyas que el límite existe solo porque para cada $\theta$ fijo $\lim_{r\to 0^+} f(r\cos\theta, r\operatorname{sen}\theta) = L$! Eso equivale solo a probar rectas radiales. Necesitás **acotar de manera uniforme en $\theta$** (eliminar $\theta$ con $|\cos\theta|\le 1$, $|\operatorname{sen}\theta|\le 1$, etc.).

### Herramienta 3: Límites notables de 1 variable por composición
Si $u(x,y) \to 0$ cuando $(x,y)\to P_0$ (y $u \neq 0$ cerca de $P_0$), valen:
$$\lim \frac{\operatorname{sen}(u)}{u} = 1, \qquad \lim \frac{e^u - 1}{u} = 1, \qquad \lim \frac{\ln(1+u)}{u} = 1, \qquad \lim \frac{1-\cos u}{u^2} = \frac{1}{2}$$

---

## 5. Continuidad y discontinuidades

Sea $f: D \subseteq \mathbb{R}^n \to \mathbb{R}$ y $P_0 \in D$. Decimos que **$f$ es continua en $P_0$** si se cumplen las 3 condiciones:
1. Existe $f(P_0)$ (es decir, $P_0 \in D$).
2. Existe $\lim_{P \to P_0} f(P) = L$ (finito).
3. $\lim_{P \to P_0} f(P) = f(P_0)$.

Decimos que $f$ es **continua en un conjunto $A$** si es continua en cada punto de $A$.

### Propiedades de funciones continuas
- Suma, resta, producto y cociente (con denominador $\neq 0$) de funciones continuas son continuas.
- **Composición:** Si $\vec{g}$ es continua en $P_0$ y $f$ es continua en $\vec{g}(P_0)$, entonces $f \circ \vec{g}$ es continua en $P_0$.
- Todos los polinomios en varias variables son continuos en $\mathbb{R}^n$. Las funciones racionales son continuas en todo su dominio (donde el denominador no se anula).
- Una función vectorial $\vec{F} = (F_1, \dots, F_m)$ es continua en $P_0$ $\iff$ cada componente $F_i$ es continua en $P_0$.
- **Teorema de Weierstrass (clave en Unidad 5):** Toda función escalar continua en un conjunto **compacto** (cerrado y acotado) $K \subseteq \mathbb{R}^n$ alcanza en $K$ un máximo absoluto y un mínimo absoluto.

### Clasificación de discontinuidades en un punto de acumulación $P_0$
1. **Discontinuidad evitable:** **Existe** el límite doble finito $\lim_{P\to P_0} f(P) = L$, pero $P_0 \notin D$ o bien $f(P_0) \neq L$.
   - *Se puede "reparar"* redefiniendo $f^*(P_0) = L$.
2. **Discontinuidad esencial:** **No existe** el límite doble finito $\lim_{P\to P_0} f(P)$ (ya sea porque los caminos dan distinto, oscila o tiende a $\pm\infty$). No existe manera de definir $f(P_0)$ para hacerla continua.
