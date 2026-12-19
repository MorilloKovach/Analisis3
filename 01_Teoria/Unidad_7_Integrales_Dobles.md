# Unidad 7 — Integrales Dobles Cartesianas

> **Contenidos del programa oficial (3639):** Teorema de Fubini. Tipos de regiones. Cambio de orden de integración. Aplicaciones al cálculo de volúmenes. *(En coordenadas cartesianas).*

---

## 1. Definición de integral doble sobre un rectángulo

Sea $f: R \to \mathbb{R}$ una función acotada sobre el rectángulo cerrado $R = [a, b] \times [c, d] \subseteq \mathbb{R}^2$.
Al particionar $[a,b]$ en $m$ subintervalos y $[c,d]$ en $n$ subintervalos, el rectángulo queda dividido en $m \cdot n$ subrectángulos $R_{ij}$ de área $\Delta A_{ij} = \Delta x_i\,\Delta y_j$. Elegimos un punto muestra $(x_{ij}^*, y_{ij}^*) \in R_{ij}$ y formamos la **suma doble de Riemann**:
$$S_{m,n} = \sum_{i=1}^m \sum_{j=1}^n f(x_{ij}^*, y_{ij}^*)\,\Delta A_{ij}$$

Si existe el límite cuando la norma de la partición $\|P\| \to 0$ (independientemente de la partición y los puntos muestra), decimos que $f$ es **integrable en $R$** y definimos:
$$\iint_R f(x, y)\,dA = \lim_{\|P\|\to 0} \sum_{i=1}^m \sum_{j=1}^n f(x_{ij}^*, y_{ij}^*)\,\Delta A_{ij}$$

- **Interpretación geométrica:** si $f(x, y) \ge 0$ en $R$, la integral doble representa el **volumen** del sólido acotado superiormente por la superficie $z = f(x,y)$ e inferiormente por el rectángulo $R$ en el plano $xy$. Si $f$ toma valores positivos y negativos, da el **volumen neto (con signo)**.
- **Condición suficiente de integrabilidad:** toda función **continua** en $R$ (o acotada con discontinuidades sobre un número finito de curvas suaves) es integrable en $R$.

---

## 2. Teorema de Fubini (integrales iteradas)

### Versión 1: Sobre rectángulos $R = [a, b] \times [c, d]$
Si $f(x, y)$ es continua en el rectángulo $R = [a, b] \times [c, d]$, entonces la integral doble puede calcularse mediante cualquiera de las dos **integrales iteradas**:
$$\iint_R f(x, y)\,dA = \int_a^b \left(\int_c^d f(x, y)\,dy\right)dx = \int_c^d \left(\int_a^b f(x, y)\,dx\right)dy$$

- **Cálculo práctico:** al integrar internamente respecto de $y$, se trata a $x$ como una **constante** (como en derivadas parciales, pero al revés).
- **Caso factorizable (atajo muy útil):** si $f(x, y) = g(x)\,h(y)$ sobre un **rectángulo** $[a,b]\times[c,d]$ (¡solo sobre rectángulos con límites constantes!):
  $$\iint_{[a,b]\times[c,d]} g(x)\,h(y)\,dA = \left(\int_a^b g(x)\,dx\right) \cdot \left(\int_c^d h(y)\,dy\right)$$

---

## 3. Integrales dobles sobre regiones generales (Tipos de regiones)

Si $D \subseteq \mathbb{R}^2$ es una región acotada no rectangular, extendemos $f$ por cero fuera de $D$ en un rectángulo que la contenga. Para calcular la integral efectivamente, clasificamos a $D$ en regiones elementales:

### Región Tipo I (verticalmente simple / proyectable sobre el eje $x$)
$D$ está acotada entre dos rectas verticales $x = a$, $x = b$ y entre dos funciones continuas de $x$: un "piso" $y = g_1(x)$ y un "techo" $y = g_2(x)$:
$$D = \big\{(x, y) \in \mathbb{R}^2 : a \le x \le b,\quad g_1(x) \le y \le g_2(x)\big\}$$
**Fórmula (Teorema de Fubini para regiones Tipo I):**
$$\iint_D f(x, y)\,dA = \int_a^b \left(\int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\right)dx$$
*Regla mnemotécnica:* trazás una **flecha vertical** de abajo hacia arriba: entra por $y = g_1(x)$ (límite inferior), sale por $y = g_2(x)$ (límite superior), y barrés esa flecha de izquierda ($x=a$) a derecha ($x=b$).

### Región Tipo II (horizontalmente simple / proyectable sobre el eje $y$)
$D$ está acotada entre dos rectas horizontales $y = c$, $y = d$ y entre dos funciones continuas de $y$: una "pared izquierda" $x = h_1(y)$ y una "pared derecha" $x = h_2(y)$:
$$D = \big\{(x, y) \in \mathbb{R}^2 : c \le y \le d,\quad h_1(y) \le x \le h_2(y)\big\}$$
**Fórmula (Teorema de Fubini para regiones Tipo II):**
$$\iint_D f(x, y)\,dA = \int_c^d \left(\int_{h_1(y)}^{h_2(y)} f(x, y)\,dx\right)dy$$
*Regla mnemotécnica:* trazás una **flecha horizontal** de izquierda a derecha: entra por $x = h_1(y)$, sale por $x = h_2(y)$, y barrés de abajo ($y=c$) hacia arriba ($y=d$).

### Regiones mixtas (descomposición aditiva)
Muchas regiones (ej. un triángulo con dos bordes superiores distintos) no son de un solo tipo con una sola fórmula, pero pueden partirse en subregiones disjuntas en su interior $D = D_1 \cup D_2$:
$$\iint_{D_1 \cup D_2} f(x,y)\,dA = \iint_{D_1} f(x,y)\,dA + \iint_{D_2} f(x,y)\,dA$$

> **⚠️ Dos errores críticos en límites de integración:**
> 1. Los **límites exteriores** SIEMPRE deben ser **números constantes** (el resultado final de una integral doble es un número real, nunca una función de $x$ o $y$).
> 2. En $\int_a^b \int_{g_1(x)}^{g_2(x)} f(x,y)\,dy\,dx$, los límites internos pueden depender **solo de la variable exterior ($x$)**, nunca de $y$.

---

## 4. Propiedades básicas de la integral doble

Sean $f, g$ integrables sobre $D$:
1. **Linealidad:** $\iint_D [\alpha f(x,y) + \beta g(x,y)]\,dA = \alpha \iint_D f\,dA + \beta \iint_D g\,dA$.
2. **Monotonía:** Si $f(x,y) \le g(x,y)$ en $D \implies \iint_D f\,dA \le \iint_D g\,dA$. En particular, si $f \ge 0$ en $D$, la integral es $\ge 0$.
3. **Acotación:** Si $m \le f(x,y) \le M$ en $D \implies m\cdot \operatorname{Area}(D) \le \iint_D f\,dA \le M\cdot \operatorname{Area}(D)$.
4. **Aditividad sobre dominios:** Si $D = D_1 \cup D_2$ con $\operatorname{Area}(D_1 \cap D_2) = 0$, $\iint_D f\,dA = \iint_{D_1} f\,dA + \iint_{D_2} f\,dA$.
5. **Desigualdad triangular:** $\left|\iint_D f\,dA\right| \le \iint_D |f|\,dA$.

---

## 5. Cambio de orden de integración (¡ejercicio clásico de parcial!)

### ¿Para qué sirve cambiar el orden de integración?
1. **Integrandos sin primitiva elemental en el orden dado:** por ejemplo, $\int_0^1 \int_x^1 e^{y^2}\,dy\,dx$ no se puede integrar en $y$ (no existe primitiva elemental de $e^{y^2}$). Pero al invertir a $dx\,dy$, aparece un factor $y$ al integrar $dx$ que permite hacer la sustitución $u = y^2$! Otros clásicos: $\frac{\operatorname{sen} y}{y}$, $\cos(x^2)$, $\sqrt{1 + y^3}$.
2. **Simplificar la región:** pasar de 2 integrales sumadas a 1 sola integral (o evitar raíces complicadas).

### Algoritmo infalible en 4 pasos para invertir el orden
1. **Extraer las desigualdades** directamente de la integral original.
   *Ejemplo:* $\int_0^1 \int_x^1 (\dots)\,dy\,dx \implies 0 \le x \le 1$ y $x \le y \le 1$.
2. **Graficar la región $D$ en el plano $xy$:** dibujar todas las curvas frontera ($x=0$, $x=1$, $y=x$, $y=1$) y marcar todos los **puntos de intersección (vértices)** con sus coordenadas exactas.
3. **Describir la misma región en el otro tipo:**
   - Si estaba en Tipo I ($dy\,dx$), ahora trazá flechas horizontales (Tipo II: $dx\,dy$).
   - Despejá $x$ en función de $y$ en cada borde y fijá el rango numérico $[c, d]$ de $y$.
   - En el ejemplo: $0 \le y \le 1$ y $0 \le x \le y$.
4. **Reescribir la integral** con los nuevos límites (recordando que si el borde izquierdo o derecho cambia de curva a mitad de camino, hay que dividir en suma de dos integrales):
   $$\int_0^1 \int_0^y e^{y^2}\,dx\,dy = \int_0^1 y\,e^{y^2}\,dy = \left[\frac{1}{2}e^{y^2}\right]_0^1 = \frac{e - 1}{2}$$

---

## 6. Aplicaciones: Áreas y Volúmenes en coordenadas cartesianas

### A. Área de una región plana $D \subseteq \mathbb{R}^2$
Tomando $f(x, y) \equiv 1$:
$$\operatorname{Area}(D) = \iint_D 1\,dA$$

### B. Volumen de un sólido $E \subseteq \mathbb{R}^3$
1. **Bajo una superficie no negativa $z = f(x, y) \ge 0$ sobre $D$:**
   $$V(E) = \iint_D f(x, y)\,dA$$
2. **Entre dos superficies (techo y piso):** si $E$ está acotado arriba por $z = f_{\text{techo}}(x, y)$ y abajo por $z = f_{\text{piso}}(x, y)$ (con $f_{\text{piso}} \le f_{\text{techo}}$) sobre la proyección $D$ en el plano $xy$:
   $$V(E) = \iint_D \big[f_{\text{techo}}(x, y) - f_{\text{piso}}(x, y)\big]\,dA$$

### Cómo hallar la región $D$ (proyección) en un problema de volumen
1. **Identificar "techo" y "piso":** despejá $z$ en las superficies que acotan verticalmente al sólido.
2. **Hallar la proyección $D$ sobre el plano $xy$:**
   - Si el sólido está limitado lateralmente por planos/cilindros verticales (ej. $x=0$, $y=0$, $y=x^2$), esas ecuaciones ya definen $D$.
   - Si el sólido queda encerrado por la intersección de techo y piso, **igualá $z_{\text{techo}} = z_{\text{piso}}$** para eliminar $z$: la ecuación resultante en $(x, y)$ es la frontera de $D$.
   - *Tip:* Si el sólido es más fácil de proyectar en el plano $xz$ o $yz$ (por ejemplo, un cilindro de eje $x$), podés cambiar los roles de las variables e integrar $\iint_{D_{xz}} (y_{\text{der}} - y_{\text{izq}})\,dx\,dz$ o $\iint_{D_{yz}} (x_{\text{frente}} - x_{\text{atrás}})\,dy\,dz$.
3. **Verificación de sentido común:** un volumen o área **SIEMPRE debe ser estrictamente positivo ($> 0$)**. Si te da negativo, invertiste el techo con el piso o un límite inferior con el superior!
