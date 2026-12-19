# Unidad 1 — Funciones de Varias Variables y Topología

> **Contenidos del programa oficial (3639):** Funciones escalares y vectoriales. Dominio. Conjuntos abiertos y cerrados. Punto interior y punto frontera. Conjuntos, curvas y superficies de nivel. Graficación de superficies. Curvas parametrizadas. Composición de funciones de varias variables.

---

## 1. Funciones escalares y vectoriales

Una función en varias variables asigna a cada punto de un dominio $D \subseteq \mathbb{R}^n$ un único elemento en $\mathbb{R}^m$:
$$f : D \subseteq \mathbb{R}^n \longrightarrow \mathbb{R}^m$$

Según los valores de $n$ y $m$ recibirá nombres específicos:

| Tipo de función | Notación | Qué representa geométricamente | Ejemplo |
| :--- | :--- | :--- | :--- |
| **Función real de 1 variable** | $f: D \subseteq \mathbb{R} \to \mathbb{R}$ | Curva en el plano $xy$ ($y = f(x)$) | $f(x) = x^2$ |
| **Función vectorial de 1 variable** (curva parametrizada) | $\vec{r}: I \subseteq \mathbb{R} \to \mathbb{R}^2$ o $\mathbb{R}^3$ | Trayectoria/curva en el plano o espacio | $\vec{r}(t) = (\cos t, \operatorname{sen} t, t)$ |
| **Campo escalar** (función escalar de varias variables) | $f: D \subseteq \mathbb{R}^n \to \mathbb{R}$ ($n \ge 2$) | Si $n=2$: superficie $z = f(x,y)$ en $\mathbb{R}^3$. Si $n=3$: distribución escalar (ej. temperatura $T(x,y,z)$) | $f(x,y) = \sqrt{9 - x^2 - y^2}$ |
| **Campo vectorial** (función vectorial de varias variables) | $\vec{F}: D \subseteq \mathbb{R}^n \to \mathbb{R}^m$ ($n, m \ge 2$) | Transformación o vector en cada punto del espacio | $\vec{F}(x,y) = (x^2 - y,\; e^{xy})$ |

### Componentes de una función vectorial
Si $\vec{F}: D \subseteq \mathbb{R}^n \to \mathbb{R}^m$, se escribe mediante sus $m$ **funciones componentes** (que son funciones escalares):
$$\vec{F}(\vec{x}) = \big(F_1(\vec{x}),\; F_2(\vec{x}),\; \dots,\; F_m(\vec{x})\big)$$

---

## 2. Dominio natural e imagen

- **Dominio natural ($D_f$):** es el conjunto más grande de puntos $\vec{x} \in \mathbb{R}^n$ para los cuales la fórmula de $f(\vec{x})$ produce un valor real bien definido.
  - Para una función vectorial $\vec{F} = (F_1, \dots, F_m)$, su dominio es la **intersección** de los dominios de sus componentes: $D_{\vec{F}} = D_{F_1} \cap D_{F_2} \cap \dots \cap D_{F_m}$.
- **Imagen o recorrido ($\operatorname{Im}(f)$):** conjunto de valores que toma la función: $\{f(\vec{x}) : \vec{x} \in D_f\}$.

### Restricciones habituales al calcular dominios en $\mathbb{R}^2$ y $\mathbb{R}^3$
1. **Denominadores:** deben ser $\neq 0$.
2. **Raíces de índice par** ($\sqrt{A}$, $\sqrt[4]{A}$): el radicando debe ser $A \ge 0$ (si está en el denominador, $A > 0$).
3. **Logaritmos** ($\ln A$): el argumento debe ser estrictamente positivo ($A > 0$).
4. **Arcoseno / Arcocoseno** ($\operatorname{arcsen} A$, $\arccos A$): $-1 \le A \le 1$.
5. **Tangente** ($\tan A$): $A \neq \frac{\pi}{2} + k\pi$, $k \in \mathbb{Z}$.

> **Cómo graficar un dominio en $\mathbb{R}^2$:**
> 1. Reemplazá cada desigualdad por una igualdad para dibujar las **curvas frontera** (línea **continua** si incluye $\le$ o $\ge$; línea **punteada** si es $<$ o $>$ o $\neq$).
> 2. Probá un **punto de prueba** (como $(0,0)$, si no pertenece a la frontera) para decidir qué lado sombrear.
> 3. Si hay varias condiciones, el dominio es la **intersección** de las regiones.

---

## 3. Nociones básicas de topología en $\mathbb{R}^n$

### Norma y distancia euclídea
Para $P = (x_1, \dots, x_n)$ y $Q = (y_1, \dots, y_n)$ en $\mathbb{R}^n$:
$$\|P\| = \sqrt{x_1^2 + \dots + x_n^2}, \qquad d(P, Q) = \|P - Q\| = \sqrt{(x_1 - y_1)^2 + \dots + (x_n - y_n)^2}$$

### Bola abierta (entorno) y entorno reducido
- **Bola abierta** de centro $P_0$ y radio $r > 0$:
  $$B(P_0, r) = \{P \in \mathbb{R}^n : \|P - P_0\| < r\}$$
  En $\mathbb{R}^2$ es un disco abierto sin el borde; en $\mathbb{R}^3$ es una esfera sin la cáscara.
- **Entorno reducido (bola perforada):** $B^*(P_0, r) = B(P_0, r) \setminus \{P_0\} = \{P \in \mathbb{R}^n : 0 < \|P - P_0\| < r\}$. *(Se usa en la definición de límite).*

### Clasificación de puntos respecto de un conjunto $A \subseteq \mathbb{R}^n$
1. **Punto interior:** $P_0 \in A$ es punto interior de $A$ si existe $r > 0$ tal que $B(P_0, r) \subseteq A$. El conjunto de todos los puntos interiores se llama **interior de $A$** y se nota $\operatorname{int}(A)$ o $A^\circ$.
2. **Punto exterior:** $P_0 \notin A$ tal que existe $r > 0$ con $B(P_0, r) \subseteq A^c$ (no toca a $A$).
3. **Punto frontera:** $P_0 \in \mathbb{R}^n$ (puede pertenecer o no a $A$) es punto frontera si **para todo** $r > 0$, la bola $B(P_0, r)$ contiene al menos un punto de $A$ y al menos un punto de $A^c$. El conjunto de puntos frontera se llama **frontera de $A$** y se nota $\partial A$ o $\operatorname{Fr}(A)$.

### Conjuntos abiertos, cerrados y acotados
- **$A$ es abierto** $\iff$ todos sus puntos son interiores ($A = \operatorname{int}(A)$) $\iff$ $A$ no contiene ninguno de sus puntos frontera ($A \cap \partial A = \emptyset$).
- **$A$ es cerrado** $\iff$ contiene a toda su frontera ($\partial A \subseteq A$) $\iff$ su complemento $A^c = \mathbb{R}^n \setminus A$ es abierto.
- **¡Cuidado!** Un conjunto puede ser **ni abierto ni cerrado** (ej. $A = \{(x,y) : 1 \le x^2 + y^2 < 4\}$, contiene la circunferencia interior pero no la exterior). Y $\emptyset$ y $\mathbb{R}^n$ son los únicos conjuntos **abiertos y cerrados a la vez**.
- **$A$ es acotado** si existe $M > 0$ tal que $A \subseteq B(\vec{0}, M)$ (cabe dentro de algún círculo/esfera de radio finito).
- **$A$ es compacto** (en $\mathbb{R}^n$, por Heine-Borel) $\iff$ es **cerrado y acotado** *(fundamental en Unidad 5 para garantizar extremos absolutos por Weierstrass)*.

---

## 4. Conjuntos, curvas y superficies de nivel

Sea $f: D \subseteq \mathbb{R}^n \to \mathbb{R}$ un campo escalar y $k \in \operatorname{Im}(f)$ una constante. El **conjunto de nivel $k$** es:
$$C_k = \{\vec{x} \in D : f(\vec{x}) = k\} \subseteq \mathbb{R}^n$$

- **Si $n = 2$ ($z = f(x,y)$):** $C_k = \{(x,y) \in D : f(x,y) = k\}$ son **curvas de nivel** en el plano $xy$. Geométricamente, se obtienen cortando la superficie $z = f(x,y)$ con el plano horizontal $z = k$ y proyectando esa intersección sobre el plano $xy$ (como las curvas de altura en un mapa topográfico).
  - Dos curvas de nivel correspondientes a constantes distintas $k_1 \neq k_2$ **nunca se cortan** (porque $f$ es función y no puede tomar dos valores distintos en el mismo punto).
- **Si $n = 3$ ($w = f(x,y,z)$):** $S_k = \{(x,y,z) \in D : f(x,y,z) = k\}$ son **superficies de nivel** en $\mathbb{R}^3$. Como la gráfica de $w = f(x,y,z)$ vive en $\mathbb{R}^4$ (no se puede dibujar), las superficies de nivel son nuestra herramienta principal para visualizarla.

**Ejemplo rápido:**
Para $f(x,y) = x^2 + y^2$:
- $k < 0$: $C_k = \emptyset$.
- $k = 0$: $C_0 = \{(0,0)\}$ (un punto).
- $k > 0$: $C_k$ es la circunferencia centrada en el origen de radio $\sqrt{k}$. Al apilar estas circunferencias a altura $z = k$, reconstruimos el **paraboloide circular** $z = x^2 + y^2$.

---

## 5. Graficación de superficies en $\mathbb{R}^3$

Para bosquejar una superficie $F(x,y,z) = 0$ (o $z = f(x,y)$) usamos el **método de trazas**:
1. **Traza con el plano $xy$ ($z = 0$)** y cortes horizontales $z = k$ (curvas de nivel).
2. **Traza con el plano $xz$ ($y = 0$)** y cortes $y = k$.
3. **Traza con el plano $yz$ ($x = 0$)** y cortes $x = k$.
4. Identificar simetrías (si solo aparecen $x^2$, es simétrica respecto del plano $yz$, etc.).

### Atlas indispensable de superficies en AM3
1. **Planos:** $Ax + By + Cz = D$. Se dibujan hallando las 3 intersecciones con los ejes (si $A, B, C, D \neq 0$).
2. **Cilindros:** falta una variable en la ecuación. Ejemplo: $x^2 + y^2 = 4$ (cilindro circular de eje $z$); $z = y^2$ (cilindro parabólico de generatrices paralelas al eje $x$).
3. **Esfera y Elipsoide:** $\frac{(x-x_0)^2}{a^2} + \frac{(y-y_0)^2}{b^2} + \frac{(z-z_0)^2}{c^2} = 1$. Todas las trazas son elipses (o circunferencias).
4. **Paraboloide elíptico:** $z = \frac{x^2}{a^2} + \frac{y^2}{b^2}$. Trazas horizontales ($z = k > 0$): elipses; trazas verticales ($x=0, y=0$): parábolas abiertas hacia $+z$.
   - *Variante:* $z = 4 - x^2 - y^2$ tiene vértice en $(0,0,4)$ y abre hacia abajo ($-z$).
5. **Paraboloide hiperbólico (silla de montar):** $z = \frac{x^2}{a^2} - \frac{y^2}{b^2}$. En $y=0$ es parábola hacia arriba; en $x=0$ es parábola hacia abajo; en $z=k \neq 0$ son hipérbolas; en $z=0$ son dos rectas que se cruzan.
6. **Cono elíptico:** $z^2 = \frac{x^2}{a^2} + \frac{y^2}{b^2}$ (dos hojas, vértice en el origen). ¡Atención! $z = +\sqrt{x^2 + y^2}$ es solo el **semicono superior** ($z \ge 0$).
7. **Hiperboloide de una hoja:** $\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 1$. El eje de simetría es la variable con signo negativo ($z$). Trazas horizontales: elipses para todo $z$; trazas verticales: hipérbolas.
8. **Hiperboloide de dos hojas:** $-\frac{x^2}{a^2} - \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1$. El eje es la variable con signo positivo ($z$), y existe solo para $|z| \ge c$.

---

## 6. Curvas parametrizadas

Una **curva parametrizada** es una función vectorial de una variable real:
$$\vec{r}: I \subseteq \mathbb{R} \longrightarrow \mathbb{R}^n \quad (n=2 \text{ o } 3), \qquad \vec{r}(t) = \big(x(t),\, y(t),\, z(t)\big)$$
El parámetro $t$ suele pensarse como el tiempo; la imagen $\mathcal{C} = \vec{r}(I)$ es la **traza** (curva geométrica) con una **orientación** dada al crecer $t$.

### Parametrizaciones clásicas que debés dominar
- **Recta** por $P_0$ en dirección $\vec{v}$: $\vec{r}(t) = P_0 + t\vec{v}$, $t \in \mathbb{R}$.
- **Segmento** de $A$ a $B$: $\vec{r}(t) = (1-t)A + tB$, $t \in [0, 1]$.
- **Circunferencia** de centro $(x_0, y_0)$ y radio $R$: $\vec{r}(t) = (x_0 + R\cos t,\; y_0 + R\operatorname{sen} t)$, $t \in [0, 2\pi]$.
- **Elipse** $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$: $\vec{r}(t) = (a\cos t,\; b\operatorname{sen} t)$, $t \in [0, 2\pi]$.
- **Hélice circular:** $\vec{r}(t) = (R\cos t,\; R\operatorname{sen} t,\; c\,t)$, $t \in \mathbb{R}$.
- **Intersección de dos superficies:** si una de ellas es un cilindro circular $x^2 + y^2 = R^2$, se parametriza $x(t) = R\cos t$, $y(t) = R\operatorname{sen} t$, y se despeja $z(t)$ de la segunda superficie. Si una relación es algebraica simple (ej. $y = x^2$), se toma $x = t$, $y = t^2$, y se sustituye en la otra.

---

## 7. Composición de funciones de varias variables

Dadas $\vec{g}: D_g \subseteq \mathbb{R}^n \to \mathbb{R}^p$ y $\vec{f}: D_f \subseteq \mathbb{R}^p \to \mathbb{R}^m$, la **función compuesta** $\vec{h} = \vec{f} \circ \vec{g}$ se define como:
$$(\vec{f} \circ \vec{g})(\vec{x}) = \vec{f}\big(\vec{g}(\vec{x})\big)$$

- **Condición dimensional (compatibilidad):** la dimensión del codominio de la función interna ($\vec{g}$, que va a $\mathbb{R}^p$) **debe coincidir** con la dimensión del dominio de la función externa ($\vec{f}$, que sale de $\mathbb{R}^p$).
- **Dominio de la composición:**
  $$D_{\vec{f} \circ \vec{g}} = \{\vec{x} \in D_{\vec{g}} : \vec{g}(\vec{x}) \in D_{\vec{f}}\}$$

> **⚠️ Error típico de examen:** Calcular el dominio de $f \circ g$ solo mirando la expresión algebraica simplificada de $f(g(\vec{x}))$ y olvidarse de exigir $\vec{x} \in D_g$. Por ejemplo, si $g(x,y) = \sqrt{x+y}$ y $f(u) = u^2$, entonces $(f \circ g)(x,y) = x + y$, pero su dominio **NO** es $\mathbb{R}^2$, sino $\{(x,y) \in \mathbb{R}^2 : x + y \ge 0\}$.
