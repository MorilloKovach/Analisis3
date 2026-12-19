# Unidad 5 — Taylor y Extremos

> **Contenidos del programa oficial (3639):** Derivadas parciales sucesivas. Teorema de Schwarz. Teorema de Taylor para funciones de varias variables. Máximos y mínimos locales, y puntos de ensilladura: condiciones necesarias y condiciones suficientes. Extremos condicionados. Multiplicador de Lagrange. Función lagrangiana y criterio de clasificación de los puntos críticos. Problemas de distancias mínima o máxima a curvas.

---

## 1. Derivadas parciales sucesivas y Teorema de Schwarz

Si $f: D \subseteq \mathbb{R}^2 \to \mathbb{R}$ admite derivadas parciales $f_x$ y $f_y$, podemos volver a derivarlas parcialmente para obtener las **cuatro derivadas parciales de segundo orden**:
$$f_{xx} = \frac{\partial^2 f}{\partial x^2} = \frac{\partial}{\partial x}\left(\frac{\partial f}{\partial x}\right), \qquad f_{yy} = \frac{\partial^2 f}{\partial y^2} = \frac{\partial}{\partial y}\left(\frac{\partial f}{\partial y}\right)$$
$$f_{xy} = \frac{\partial^2 f}{\partial y\,\partial x} = \frac{\partial}{\partial y}\left(\frac{\partial f}{\partial x}\right), \qquad f_{yx} = \frac{\partial^2 f}{\partial x\,\partial y} = \frac{\partial}{\partial x}\left(\frac{\partial f}{\partial y}\right)$$

> **⚠️ Ojo con las dos notaciones de derivadas cruzadas:**
> - Con subíndices se lee de **izquierda a derecha**: $f_{xy} = (f_x)_y$ (primero respecto de $x$, luego respecto de $y$).
> - Con Leibniz se lee de **derecha a izquierda**: $\frac{\partial^2 f}{\partial y\,\partial x} = \frac{\partial}{\partial y}\left(\frac{\partial f}{\partial x}\right)$.

### Teorema de Schwarz (o Clairaut)
Sea $f: U \subseteq \mathbb{R}^2 \to \mathbb{R}$ ($U$ abierto) y $P_0 \in U$. Si existen $f_x, f_y, f_{xy}, f_{yx}$ en $U$ y las derivadas cruzadas $f_{xy}$ y $f_{yx}$ son **continuas en $P_0$**, entonces:
$$f_{xy}(P_0) = f_{yx}(P_0)$$
- En general, si $f \in C^k(U)$ (todas las parciales hasta orden $k$ son continuas), las derivadas mixtas de orden $\le k$ no dependen del orden de derivación.
- *(Ver contraejemplo clásico donde $f_{xy}(0,0) \neq f_{yx}(0,0)$ en `02_Ejercicios_Teoricos/`).*

---

## 2. Teorema y Polinomio de Taylor en varias variables

Generaliza la aproximación polinomial de una variable. Sea $f \in C^2(U)$ (o $C^3(U)$ para el resto de orden 2) en un abierto convexo $U \subseteq \mathbb{R}^2$ que contiene a $P_0 = (x_0, y_0)$. Llamando $h = x - x_0$ y $k = y - y_0$:

### Polinomio de Taylor de orden 1 (función lineal aproximante)
$$P_1(x, y) = f(P_0) + f_x(P_0)\,h + f_y(P_0)\,k$$

### Polinomio de Taylor de orden 2
$$P_2(x, y) = f(P_0) + f_x(P_0)\,h + f_y(P_0)\,k + \frac{1}{2}\Big[f_{xx}(P_0)\,h^2 + 2f_{xy}(P_0)\,h k + f_{yy}(P_0)\,k^2\Big]$$

En **forma matricial** (válida para cualquier dimensión $n$, con $\vec{h} = \vec{x} - \vec{x}_0$):
$$P_2(\vec{x}) = f(\vec{x}_0) + \nabla f(\vec{x}_0)\cdot \vec{h} + \frac{1}{2}\,\vec{h}^T\,\mathcal{H}_f(\vec{x}_0)\,\vec{h}$$
donde $\mathcal{H}_f(\vec{x}_0)$ es la **matriz Hessiana** de $f$ en $\vec{x}_0$:
$$\mathcal{H}_f(P_0) = \begin{pmatrix} f_{xx}(P_0) & f_{xy}(P_0) \\ f_{yx}(P_0) & f_{yy}(P_0) \end{pmatrix}$$
*(que es simétrica si $f \in C^2$ por el Teorema de Schwarz).*

### Fórmula de Taylor con resto (orden 2)
Si $f \in C^3(U)$, existe un punto intermedio $C = (x_0 + \theta h,\; y_0 + \theta k)$ con $\theta \in (0, 1)$ tal que:
$$f(x, y) = P_2(x, y) + R_2(x, y)$$
donde el **resto de Lagrange** de orden 2 es:
$$R_2(x, y) = \frac{1}{3!}\Big[f_{xxx}(C)h^3 + 3f_{xxy}(C)h^2 k + 3f_{xyy}(C)h k^2 + f_{yyy}(C)k^3\Big]$$
y además cumple la **propiedad del resto de Peano**: $\lim_{(h,k)\to(0,0)} \frac{R_2(x_0+h, y_0+k)}{h^2 + k^2} = 0$.

*Conexión directa con extremos:* En un punto crítico ($\nabla f(P_0) = \vec{0}$), los términos de orden 1 desaparecen, por lo que:
$$f(x_0+h, y_0+k) - f(x_0, y_0) \approx \frac{1}{2}\,\vec{h}^T\,\mathcal{H}_f(P_0)\,\vec{h}$$
¡El signo de la forma cuadrática asociada a la Hessiana determina localmente si la superficie se curva hacia arriba (mínimo), hacia abajo (máximo) o en sentidos opuestos (silla)!

---

## 3. Extremos locales (libres) y puntos de ensilladura

Sea $f: D \subseteq \mathbb{R}^2 \to \mathbb{R}$ y $P_0 \in D$:
- **Máximo local (relativo):** $\exists r > 0$ tal que $f(P) \le f(P_0)$ para todo $P \in B(P_0, r) \cap D$.
- **Mínimo local (relativo):** $\exists r > 0$ tal que $f(P) \ge f(P_0)$ para todo $P \in B(P_0, r) \cap D$.
- **Punto de ensilladura (silla):** $P_0$ es un punto crítico donde, en todo entorno $B(P_0, r)$, existen puntos $P_1$ con $f(P_1) > f(P_0)$ y puntos $P_2$ con $f(P_2) < f(P_0)$ (no es ni máximo ni mínimo local).

### Condición necesaria de extremo interior (Teorema de Fermat)
Si $f$ tiene un extremo local en un **punto interior** $P_0 \in \operatorname{int}(D)$ y existen las derivadas parciales en $P_0$, entonces:
$$\nabla f(P_0) = \vec{0} \iff f_x(P_0) = 0 \quad \text{y} \quad f_y(P_0) = 0$$
Un punto interior donde $\nabla f(P_0) = \vec{0}$ (o donde alguna derivada parcial no existe) se llama **punto crítico (o estacionario)**.

### Condición suficiente para 2 variables (Criterio del Hessiano)
Sea $f \in C^2$ en un entorno abierto de un punto crítico $P_0$ ($\nabla f(P_0) = \vec{0}$). Definimos el **determinante Hessiano**:
$$H(P_0) = \det \mathcal{H}_f(P_0) = f_{xx}(P_0)\,f_{yy}(P_0) - \big[f_{xy}(P_0)\big]^2$$

| Condición en $P_0$ | Clasificación de $P_0$ | Geometría local |
| :--- | :--- | :--- |
| $H(P_0) > 0$ y $f_{xx}(P_0) > 0$ | **Mínimo local estricto** | Forma de "cuenco" hacia arriba ($d^2 f > 0$ definida positiva) |
| $H(P_0) > 0$ y $f_{xx}(P_0) < 0$ | **Máximo local estricto** | Forma de "domo" hacia abajo ($d^2 f < 0$ definida negativa) |
| $H(P_0) < 0$ | **Punto de ensilladura** | Silla de montar ($d^2 f$ indefinida) |
| $H(P_0) = 0$ | **El criterio NO decide** | Puede ser mínimo ($x^4+y^4$), máximo ($-x^4-y^4$) o silla ($x^3+y^3$ o $x^2-y^3$). Estudiar el signo de $\Delta f = f(x,y) - f(P_0)$ directamente. |

> **Nota para 3 variables ($f(x,y,z)$):** Se usa el **criterio de Sylvester** con los menores principales $\Delta_1 = f_{xx}$, $\Delta_2 = \det \mathcal{H}_{2\times 2}$, $\Delta_3 = \det \mathcal{H}_{3\times 3}$:
> - Mínimo local: $\Delta_1 > 0,\; \Delta_2 > 0,\; \Delta_3 > 0$.
> - Máximo local: $\Delta_1 < 0,\; \Delta_2 > 0,\; \Delta_3 < 0$.

---

## 4. Extremos condicionados — Multiplicadores de Lagrange

Buscamos los máximos y mínimos de una función objetivo $f(x,y)$ (o $f(x,y,z)$) sujeta a una **condición de ligadura (restricción)** $g(x,y) = 0$ (o $g(x,y,z) = 0$).

### Teorema de los Multiplicadores de Lagrange (condición necesaria)
Sean $f, g \in C^1(U)$ en un abierto $U$. Sea $S = \{X \in U : g(X) = 0\}$ y sea $P_0 \in S$ un **punto regular** de la restricción, es decir, $\nabla g(P_0) \neq \vec{0}$.
Si $f$ restringida a $S$ alcanza un extremo local en $P_0$, entonces existe un escalar $\lambda \in \mathbb{R}$ (llamado **multiplicador de Lagrange**) tal que:
$$\nabla f(P_0) = \lambda\,\nabla g(P_0)$$

### Interpretación geométrica (¡pregunta clásica de parcial y final!)
En el extremo condicionado $P_0$, la curva de nivel de $f$ que pasa por $P_0$ es **tangente** a la curva restricción $g(x,y) = 0$ (si se cortaran transversalmente, podríamos movernos a lo largo de $g=0$ hacia curvas de nivel mayores o menores de $f$). Como $\nabla f(P_0)$ es perpendicular a la curva de nivel de $f$ y $\nabla g(P_0)$ es perpendicular a la curva $g=0$, ambos gradientes deben ser **paralelos**: $\nabla f(P_0) = \lambda\,\nabla g(P_0)$.

### Función Lagrangiana y sistema de ecuaciones
Definimos la **función lagrangiana**:
$$\mathcal{L}(x, y, \lambda) = f(x, y) - \lambda\,g(x, y)$$
*(Nota: algunos autores usan $+\lambda\,g(x,y)$; los puntos críticos $(x_0, y_0)$ son idénticos, solo cambia el signo de $\lambda$. Si usás el criterio de clasificación, mantené el mismo signo consistentemente).*

Hallar los puntos críticos condicionados equivale a resolver el sistema:
$$\begin{cases}
\mathcal{L}_x = f_x(x,y) - \lambda\,g_x(x,y) = 0 \\
\mathcal{L}_y = f_y(x,y) - \lambda\,g_y(x,y) = 0 \\
\mathcal{L}_\lambda = -g(x,y) = 0 \iff g(x,y) = 0
\end{cases}$$

> **⚠️ Dos alertas en Lagrange:**
> 1. **Nunca dividas por una variable o expresión sin analizar el caso en que valga $0$!** (Por ejemplo, si $2x = 2\lambda x \implies 2x(1-\lambda)=0 \implies x=0$ **O** $\lambda = 1$: abrí ambos casos en ramas separadas).
> 2. **Chequeá si hay puntos singulares donde $\nabla g(P) = \vec{0}$** (sobre $g=0$): esos puntos pueden ser extremos aunque no satisfagan la ecuación de Lagrange.

### Criterios de clasificación de puntos críticos condicionados

#### Criterio 1: Teorema de Weierstrass (cuando la restricción $S$ es compacta)
Si $S = \{g = 0\}$ es **cerrada y acotada** (ej. circunferencia, elipse, esfera, elipsoide) y $f$ es continua: $f$ alcanza máximo y mínimo absolutos en $S$. Basta evaluar $f$ en todos los puntos críticos hallados: el valor más grande es el **máximo absoluto** y el más chico el **mínimo absoluto**.

#### Criterio 2: Segunda diferencial restringida de $\mathcal{L}$ (cuando $S$ NO es compacta, ej. rectas, parábolas, hipérbolas)
Sea $f, g \in C^2$ y $(P_0, \lambda_0)$ solución del sistema de Lagrange (con $\mathcal{L} = f - \lambda g$). Consideramos el vector tangente a la restricción $(h, k) \neq (0, 0)$ tal que:
$$dg(P_0)(h, k) = g_x(P_0)\,h + g_y(P_0)\,k = 0$$
Evaluamos la segunda diferencial de la Lagrangiana en $(P_0, \lambda_0)$ sobre esas direcciones tangentes:
$$d^2\mathcal{L}(P_0, \lambda_0)(h, k) = \mathcal{L}_{xx}\,h^2 + 2\mathcal{L}_{xy}\,hk + \mathcal{L}_{yy}\,k^2$$
- Si $d^2\mathcal{L} > 0$ para todo $(h,k) \neq (0,0)$ tangente $\implies$ **$P_0$ es mínimo local condicionado**.
- Si $d^2\mathcal{L} < 0$ para todo $(h,k) \neq (0,0)$ tangente $\implies$ **$P_0$ es máximo local condicionado**.
- Si cambia de signo $\implies$ no es extremo condicionado.

#### Criterio 3: Hessiano Orlado (equivalente directo al Criterio 2 para 2 variables y 1 restricción)
$$\bar{H}(P_0, \lambda_0) = \det \begin{pmatrix} 0 & g_x & g_y \\ g_x & \mathcal{L}_{xx} & \mathcal{L}_{xy} \\ g_y & \mathcal{L}_{xy} & \mathcal{L}_{yy} \end{pmatrix}_{(P_0, \lambda_0)}$$
*(Atención a los signos — son al revés de lo intuitivo porque el pivote es $0$!)*:
- Si $\bar{H} < 0 \implies$ **mínimo local condicionado**.
- Si $\bar{H} > 0 \implies$ **máximo local condicionado**.
- Si $\bar{H} = 0 \implies$ no decide.

*(Verificación rápida: si $g_y \neq 0$, sustituyendo $k = -\frac{g_x}{g_y}h$ en $d^2\mathcal{L}$ se obtiene algebraicamente $d^2\mathcal{L} = -\frac{h^2}{g_y^2}\bar{H}$, por eso $\bar{H}$ y $d^2\mathcal{L}$ tienen **signos opuestos**!)*

### Caso con 2 restricciones en $\mathbb{R}^3$ (ej. distancia mínima a una curva intersección)
Optimizar $f(x,y,z)$ sujeto a $g_1(x,y,z) = 0$ y $g_2(x,y,z) = 0$ (con $\nabla g_1, \nabla g_2$ linealmente independientes):
$$\mathcal{L}(x,y,z,\lambda,\mu) = f - \lambda g_1 - \mu g_2 \implies \nabla f = \lambda \nabla g_1 + \mu \nabla g_2, \quad g_1 = 0, \quad g_2 = 0$$

### Truco para problemas de distancia mínima o máxima
Minimizar (o maximizar) la distancia $d(P, A) = \sqrt{(x - a)^2 + (y - b)^2}$ equivale a minimizar (o maximizar) la **distancia al cuadrado**:
$$f(x,y) = d^2 = (x - a)^2 + (y - b)^2$$
(porque $t \mapsto t^2$ es estrictamente creciente para $t \ge 0$). ¡Esto evita trabajar con raíces cuadradas al derivar! Al final del problema, recordá sacar la raíz cuadrada $\sqrt{f(P_0)}$ para informar la distancia pedida.
