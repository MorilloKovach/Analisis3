# Simulacro de Examen Final / Libre y Defensa del Coloquio del TP

Este documento cubre dos instancias decisivas:
1. **Parte A:** Guion de preguntas orales reales para defender el **Coloquio del Trabajo Práctico de Función Implícita (Semana 15)** y asegurar nota $\ge 7$ para promocionar.
2. **Parte B:** **Simulacro completo de Examen Final / Libre** (Unidades **1 a 7**, teórico + práctico, 3 horas) con su resolución completa.

---

## Parte A — Defensa Oral del Coloquio del TP de Función Implícita (12 preguntas clave)

Practicá responder estas preguntas en voz alta sin leer, dibujando esquemas simples si el docente te pasa al pizarrón:

1. **¿Qué problema resuelve el Teorema de la Función Implícita (TFI)?**
   - *Respuesta modelo:* Cuando una relación viene dada por una ecuación $F(x,y)=0$ (o $F(x,y,z)=0$, o un sistema) donde despejar explícitamente es imposible o produce múltiples ramas, el TFI da **condiciones suficientes** para asegurar que, **localmente** alrededor de un punto $P_0$, existe una **única** función explícita de clase $C^1$ que satisface la ecuación, y además permite calcular sus derivadas sin despejarla.
2. **Enunciá las 3 hipótesis exactas del TFI para $F(x,y)=0$ en $(x_0, y_0)$. ¿Qué pasa si falta cada una?**
   - *Respuesta modelo:* (1) $F(x_0, y_0) = 0$ (si no, el punto ni está en la curva); (2) $F \in C^1$ en un entorno abierto de $P_0$ (garantiza continuidad de parciales, conservación de signo de $F_y$ y diferenciabilidad); (3) $F_y(x_0, y_0) \neq 0$ (evita tangentes verticales, puntos cúspide o bifurcaciones; permite dividir por $F_y$ en $\varphi' = -F_x/F_y$).
3. **¿Por qué el resultado del TFI es solo *local* y no *global*?**
   - *Respuesta modelo:* Ejemplo concreto: $x^2 + y^2 - 1 = 0$ en $(0, 1)$ cumple $F_y(0,1) = 2 \neq 0$, pero globalmente la circunferencia no es gráfica de ninguna función (para cada $x \in (-1,1)$ hay dos $y$). Solo si restringimos tanto $x$ como $y$ a un entorno pequeño alrededor de $(0, 1)$ queda una única rama $y = +\sqrt{1-x^2}$.
4. **Si $F_y(x_0, y_0) = 0$, ¿podemos asegurar que NO existe función implícita $y = \varphi(x)$?**
   - *Respuesta modelo:* **No.** Las hipótesis del TFI son **suficientes, no necesarias**. Contraejemplo: $F(x,y) = (y-x)^3 = 0$ en $(0,0)$ tiene $F_y(0,0) = 0$ y sin embargo define $y = x \in C^\infty$. En cambio, en $x^2+y^2-1=0$ en $(1,0)$ también falla $F_y=0$ y efectivamente no existe $y(x)$ cerca de $x=1$.
5. **¿Cómo se deduce la fórmula $\varphi'(x) = -F_x/F_y$ una vez garantizada la existencia y derivabilidad de $\varphi$?**
   - *Respuesta modelo:* Por la **Regla de la Cadena** aplicada a la identidad $g(x) = F(x, \varphi(x)) \equiv 0$: derivando respecto de $x$ queda $F_x + F_y\,\varphi'(x) = 0$, y como $F_y \neq 0$ en el entorno, se despeja $\varphi'(x) = -F_x/F_y$.
6. **¿Qué garantiza que en $F(x,y,z)=0$ podamos calcular la derivada direccional de $z = \varphi(x,y)$ como $\nabla \varphi \cdot \hat{u}$?**
   - *Respuesta modelo:* El TFI garantiza no solo que existen $\varphi_x$ y $\varphi_y$, sino que **$\varphi$ es de clase $C^1$** en un entorno abierto de $(x_0, y_0)$. Al ser $C^1$, es **diferenciable**, y por el teorema de Unidad 3 toda función diferenciable cumple $D_{\hat{u}} \varphi = \nabla \varphi \cdot \hat{u}$.
7. **¿Cómo generalizás la condición $F_y \neq 0$ cuando pasás de 1 ecuación a un sistema de 2 ecuaciones?**
   - *Respuesta modelo:* En 1 ecuación pedimos que no se anule la derivada respecto de la única variable dependiente ($F_y \neq 0$ o $F_z \neq 0$). En un sistema de $m$ ecuaciones con $m$ variables dependientes $\vec{y}$, el sistema lineal que aparece al derivar tiene como matriz de coeficientes a la submatriz Jacobiana $D_{\vec{y}} \vec{F}(P_0)$. Para que tenga solución única (y aplique el TFI) exigimos que esa matriz sea invertible, es decir que el **determinante Jacobiano** $\frac{\partial(F,G)}{\partial(u,v)}\big|_{P_0} \neq 0$.
8. **En un sistema $\begin{cases} F(x,y,z)=0 \\ G(x,y,z)=0 \end{cases}$, ¿qué significado geométrico tiene $\frac{\partial(F,G)}{\partial(y,z)} \neq 0$?**
   - *Respuesta modelo:* El vector tangente a la curva intersección es $\vec{v}_T = \nabla F(P_0) \times \nabla G(P_0)$, cuya primera componente es exactamente $\frac{\partial(F,G)}{\partial(y,z)}\big|_{P_0}$. Que sea $\neq 0$ significa que las dos superficies se cortan transversalmente y la tangente a la curva NO es perpendicular al eje $x$, por lo que $x$ puede usarse como parámetro local $(x, y(x), z(x))$.
9. **¿Qué pasa si en $F(x,y,z)=0$ se cumple $F_z(P_0) = 0$, pero $\nabla F(P_0) \neq \vec{0}$?**
   - *Respuesta modelo:* No puedo aplicar el TFI para despejar $z(x,y)$, pero como $\nabla F(P_0) \neq \vec{0}$, entonces $F_x(P_0) \neq 0$ o $F_y(P_0) \neq 0$, así que el TFI sí garantiza despejar $x(y,z)$ o $y(x,z)$, y la superficie igual tiene plano tangente bien definido: $\nabla F(P_0)\cdot(X - P_0) = 0$.
10. **Al calcular una derivada segunda implícita como $\varphi_{xx}$ en $F(x,y,z)=0$, ¿cuál es el error más común?**
    - *Respuesta modelo:* Olvidarse de que $z = \varphi(x,y)$ también depende de $x$ al volver a derivar $F_x(x,y,z)$ y $F_z(x,y,z)$ respecto de $x$ (hay que aplicar Regla de la Cadena: $\frac{\partial}{\partial x}[F_x(x,y,z)] = F_{xx} + F_{xz} z_x$).
11. **¿Cómo se usa el Teorema de Bolzano en la idea de la demostración del TFI en $\mathbb{R}^2$?**
    - *Respuesta modelo:* Como $F_y(P_0) \neq 0$ (ej. $>0$) y $F_y$ es continua, en un rectángulo alrededor de $P_0$ resulta $F_y > 0$, lo que hace a $F$ estrictamente creciente en $y$: negativa en el borde inferior y positiva en el borde superior. Por continuidad en los bordes y Bolzano, para cada $x$ cercano a $x_0$ existe un $y = \varphi(x)$ donde $F(x, y) = 0$, y la monotonía estricta asegura que es único.
12. **¿Con qué otro teorema de la materia (Unidad 5) se conecta directamente el TFI?**
    - *Respuesta modelo:* La demostración del Teorema de los **Multiplicadores de Lagrange** usa el TFI sobre la restricción $g(x,y) = 0$ (donde la hipótesis de regularidad $\nabla g(P_0) \neq \vec{0}$ es precisamente la hipótesis del TFI para parametrizar localmente la restricción).

---
---

## Parte B — Simulacro de Examen Final / Libre (Unidades 1 a 7 — 3 horas)

### Bloque Teórico (3 puntos)

**T1.** *(1,5 pts)* Indique si cada afirmación es Verdadera o Falsa y justifique rigurosamente (con teorema o contraejemplo):
- (a) Si existen todas las derivadas direccionales de $f(x,y)$ en $(0,0)$, entonces $f$ es continua en $(0,0)$.
- (b) Si $f \in C^2(\mathbb{R}^2)$ tiene un punto crítico $P_0$ con determinante Hessiano $H(P_0) = 0$, entonces $P_0$ es un punto de ensilladura.
- (c) Si $y_1(x)$ e $y_2(x)$ son soluciones de la EDO lineal $y' + P(x)y = Q(x)$, entonces $y_1(x) - y_2(x)$ es solución de la homogénea $y' + P(x)y = 0$.

**T2.** *(1,5 pts)* Enuncie y demuestre: *"Si $f: D \subseteq \mathbb{R}^2 \to \mathbb{R}$ es diferenciable en $P_0 \in \operatorname{int}(D)$, entonces $f$ es continua en $P_0$ y admite derivada direccional $D_{\hat{u}} f(P_0) = \nabla f(P_0)\cdot \hat{u}$ para todo versor $\hat{u}$."*

---

### Bloque Práctico (7 puntos)

**P1 — Unidades 2 y 3 (1,4 pts):** Dada $f(x, y) = \begin{cases} \dfrac{x^2 y^2}{x^2 + y^2} & \text{si } (x,y) \neq (0,0) \\ 0 & \text{si } (x,y) = (0,0) \end{cases}$, estudie continuidad, derivadas parciales y diferenciabilidad en $(0, 0)$.

**P2 — Unidad 4 (1,4 pts):** Considere la curva implícita definida por $\begin{cases} x^2 + y^2 - z = 0 \\ x + 2y + z = 5 \end{cases}$ en $P_0 = (1, 1, 2)$. Demuestre que el sistema define localmente $y = y(x)$ y $z = z(x)$ de clase $C^1$ en un entorno de $x_0 = 1$, calcule $y'(1)$ y $z'(1)$, y obtenga las ecuaciones de la recta tangente y del plano normal a la curva en $P_0$.

**P3 — Unidad 5 (1,4 pts):** Utilice Multiplicadores de Lagrange para hallar el punto del plano $x + 2y + 2z = 9$ más cercano al origen $(0, 0, 0)$ y calcule la distancia mínima.

**P4 — Unidad 6 (1,4 pts):** Halle la curva $y = y(x)$ que pasa por $(0, 1)$ tal que la pendiente de su recta tangente en cada punto $(x, y)$ sea igual a $2x - y$. Indique el intervalo maximal de definición de la solución.

**P5 — Unidad 7 (1,4 pts):** Invierta el orden de integración y calcule $\displaystyle \int_0^{\sqrt{\pi}} \int_y^{\sqrt{\pi}} \operatorname{sen}(x^2)\,dx\,dy$.

---
---

## Resolución del Simulacro de Examen Final

### Bloque Teórico
- **T1(a) FALSO.** Contraejemplo: $f(x,y) = \frac{x^2 y}{x^4 + y^2}$ para $(x,y)\neq(0,0)$ y $f(0,0)=0$ (existen todas las $D_{\hat{u}} f(0,0)$, pero por $y=x^2$ tiende a $1/2 \neq 0$, no es continua).
- **T1(b) FALSO.** Contraejemplo: $f(x,y) = x^4 + y^4$ en $(0,0)$ tiene $\nabla f(0,0) = (0,0)$ y $H(0,0) = 0$, pero es un **mínimo local estricto** ($f(x,y) > 0 = f(0,0)$ para todo $(x,y) \neq (0,0)$).
- **T1(c) VERDADERO.** $(y_1 - y_2)' + P(x)(y_1 - y_2) = (y_1' + P y_1) - (y_2' + P y_2) = Q(x) - Q(x) = 0$.
- **T2:** Ver Demostraciones 1 y 2 completas en [Banco_Teorico_VF_Demostraciones_y_Contraejemplos.md](../02_Ejercicios_Teoricos/Banco_Teorico_VF_Demostraciones_y_Contraejemplos.md).

---

### Bloque Práctico

#### Solución P1 (Unidades 2 y 3)
1. **Continuidad en $(0,0)$:**
   $$0 \le \left|\frac{x^2 y^2}{x^2 + y^2}\right| = y^2 \cdot \underbrace{\frac{x^2}{x^2 + y^2}}_{\le 1} \le y^2 \xrightarrow[(x,y)\to(0,0)]{} 0$$
   Luego $\lim_{(x,y)\to(0,0)} f(x,y) = 0 = f(0,0) \implies$ **$f$ es continua en $(0,0)$**.
2. **Derivadas parciales en $(0,0)$:**
   $$f_x(0,0) = \lim_{h\to 0}\frac{f(h,0)-0}{h} = 0, \qquad f_y(0,0) = \lim_{k\to 0}\frac{f(0,k)-0}{k} = 0$$
3. **Diferenciabilidad en $(0,0)$ (por definición):**
   $$L = \lim_{(h,k)\to(0,0)} \frac{f(h,k) - 0 - 0\cdot h - 0\cdot k}{\sqrt{h^2 + k^2}} = \lim_{(h,k)\to(0,0)} \frac{h^2 k^2}{(h^2 + k^2)^{3/2}}$$
   Acotamos usando $h^2 \le h^2 + k^2$ y $k^2 \le h^2 + k^2$:
   $$0 \le \frac{h^2 k^2}{(h^2 + k^2)^{3/2}} \le \frac{(h^2 + k^2)(h^2 + k^2)}{(h^2 + k^2)^{3/2}} = \sqrt{h^2 + k^2} \xrightarrow[(h,k)\to(0,0)]{} 0$$
   Por el Teorema de Intercalación, $L = 0$ $\implies$ **$f$ SÍ es diferenciable en $(0,0)$**.

---

#### Solución P2 (Unidad 4)
Definimos $F(x,y,z) = x^2 + y^2 - z$ y $G(x,y,z) = x + 2y + z - 5$.
1. **Hipótesis del TFI en $P_0 = (1, 1, 2)$:**
   - $F(1,1,2) = 1 + 1 - 2 = 0$ y $G(1,1,2) = 1 + 2 + 2 - 5 = 0$. ✓
   - $F, G \in C^\infty(\mathbb{R}^3)$. ✓
   - $\nabla F(1,1,2) = (2, 2, -1)$, $\nabla G(1,1,2) = (1, 2, 1)$.
   - Jacobiano respecto de $(y, z)$:
     $$\frac{\partial(F,G)}{\partial(y,z)}\bigg|_{P_0} = \begin{vmatrix} 2 & -1 \\ 2 & 1 \end{vmatrix} = 2 - (-2) = 4 \neq 0 \quad \checkmark$$
   Por TFI, existen únicas $y(x), z(x) \in C^1$ en un entorno de $x_0 = 1$ con $y(1) = 1$, $z(1) = 2$.
2. **Derivadas en $x_0 = 1$:**
   $$\begin{cases} 2 + 2y'(1) - z'(1) = 0 \\ 1 + 2y'(1) + z'(1) = 0 \end{cases}$$
   Sumando ambas ecuaciones: $3 + 4y'(1) = 0 \implies y'(1) = -\dfrac{3}{4}$.  
   Sustituyendo en la primera: $z'(1) = 2 + 2\left(-\frac{3}{4}\right) = \dfrac{1}{2}$.
3. **Recta tangente y plano normal:**
   Vector tangente: $\vec{v}_1 = \left(1,\; -\frac{3}{4},\; \frac{1}{2}\right)$, paralelo a $\vec{v}_T = (4, -3, 2)$ *(que coincide con $\nabla F \times \nabla G = (4, -3, 2)$)*.
   - **Recta tangente:** $(x, y, z) = (1, 1, 2) + \lambda\,(4, -3, 2)$, $\lambda \in \mathbb{R}$.
   - **Plano normal:** $4(x - 1) - 3(y - 1) + 2(z - 2) = 0 \iff 4x - 3y + 2z = 5$.

---

#### Solución P3 (Unidad 5)
Minimizar $f(x, y, z) = d^2 = x^2 + y^2 + z^2$ sujeto a $g(x, y, z) = x + 2y + 2z - 9 = 0$ ($\nabla g = (1, 2, 2) \neq \vec{0}$).
Sistema de Lagrange ($\nabla f = \lambda \nabla g$):
$$\begin{cases} 2x = \lambda \\ 2y = 2\lambda \implies y = 2x \\ 2z = 2\lambda \implies z = 2x \\ x + 2y + 2z = 9 \end{cases}$$
Sustituyendo en el plano: $x + 2(2x) + 2(2x) = 9 \implies 9x = 9 \implies x = 1$, $y = 2$, $z = 2$ (con $\lambda = 2$).
- Como $d^2\mathcal{L}(h_1, h_2, h_3) = 2(h_1^2 + h_2^2 + h_3^2) > 0$ para todo vector tangente no nulo (y geométricamente $d \to +\infty$ en el plano), **$P_0 = (1, 2, 2)$ es el mínimo absoluto**.
- **Distancia mínima:** $d_{\min} = \sqrt{1^2 + 2^2 + 2^2} = \sqrt{9} = 3$. *(Control geométrico: $d = \frac{|0+0+0-9|}{\sqrt{1^2+2^2+2^2}} = 3$. ✓)*

---

#### Solución P4 (Unidad 6)
Planteo geométrico: $y' = 2x - y \iff y' + y = 2x$, con condición inicial $y(0) = 1$.
- Es una EDO lineal de 1.º orden con $P(x) = 1$ y $Q(x) = 2x$, continuas en todo $\mathbb{R} \implies$ **intervalo maximal $I = (-\infty, +\infty)$**.
- Factor integrante: $\mu(x) = e^{\int 1\,dx} = e^x$.
- $\frac{d}{dx}\big(e^x y\big) = 2x e^x$. Integrando por partes ($u = 2x$, $dv = e^x dx$):
  $$e^x y = 2x e^x - 2e^x + C \implies y(x) = 2x - 2 + C e^{-x}$$
- Condición inicial $y(0) = 1$: $1 = 0 - 2 + C \implies C = 3$.
- **Solución:** $y(x) = 2x - 2 + 3e^{-x}$, válida en **$\mathbb{R}$**.

---

#### Solución P5 (Unidad 7)
Desigualdades originales (Tipo II): $0 \le y \le \sqrt{\pi}$ y $y \le x \le \sqrt{\pi}$.
- Región $D$: triángulo de vértices $(0, 0)$, $(\sqrt{\pi}, 0)$ y $(\sqrt{\pi}, \sqrt{\pi})$, debajo de la recta $y = x$.
- Invirtiendo a Tipo I ($dy\,dx$): $0 \le x \le \sqrt{\pi}$ y $0 \le y \le x$:
  $$\int_0^{\sqrt{\pi}} \int_0^x \operatorname{sen}(x^2)\,dy\,dx = \int_0^{\sqrt{\pi}} x\operatorname{sen}(x^2)\,dx$$
- Sustitución $u = x^2$, $du = 2x\,dx$:
  $$= \left[-\frac{1}{2}\cos(x^2)\right]_0^{\sqrt{\pi}} = -\frac{1}{2}\big(\cos\pi - \cos 0\big) = -\frac{1}{2}(-1 - 1) = 1$$
