# Plan de Estudio y Recursos — Análisis Matemático III (3639)

**Universidad Nacional de La Matanza (UNLaM) — DIIT**  
**Carrera:** Ingeniería en Informática  
**Asignatura:** 3639 — Análisis Matemático III  
**Jefe de cátedra:** Lic. Héctor Oscar López  
**Carga horaria:** 4 hs semanales (64 hs totales, 16 semanas)  
**Correlativas:** Anterior: *Análisis Matemático II* | Posterior: *Probabilidad y Estadística*  
**Programa oficial de referencia:** [654_3639_AnalisisMatematicoIII.pdf](./654_3639_AnalisisMatematicoIII.pdf)

---

## 1. Cómo se aprueba y cómo se promociona (¡leé esto primero!)

Según el programa oficial, la materia tiene **dos instancias evaluativas principales** más **un único recuperatorio** (solo podés recuperar **una** de las dos instancias en Semana 16), y exige **75% de asistencia**.

| Instancia | Qué evalúa | Cronograma clave | Nota para regularizar | Nota para promocionar |
| :--- | :--- | :--- | :---: | :---: |
| **1.ª Evaluación (TP + Coloquio)** | **Función implícita de varias variables** (desarrollo progresivo desde 1 variable hasta varias variables y sistemas) | Consigna: Semana 1<br>Entrega: Semana 10<br>Devolución: Semana 12<br>Coloquio: Semana 15 *(o reentrega S14 + coloquio S16 si hay observaciones)* | $\ge 4$ | $\ge 7$ |
| **2.ª Evaluación (Parcial presencial)** | Examen escrito de **2,5 hs** sobre **Unidades 1, 3, 5, 6 y 7** | Semana 14 | $\ge 4$ | $\ge 7$ |
| **Recuperatorio** | Solo **una** instancia: o el parcial escrito, o el TP + coloquio | Semana 16 | $\ge 4$ | $\ge 7$ |

### Reglas de acreditación
- **Promoción directa:** 75% de asistencia + **$\ge 7$ en ambas instancias** (o $\ge 7$ en una y $\ge 7$ en el recuperatorio de la otra). La nota final es el promedio.
- **Cursada + Examen Final:** 75% de asistencia + **$\ge 4$ en ambas instancias** (sin llegar a 7 en ambas). El final se aprueba con $\ge 4$ y evalúa **todo el programa** (Unidades 1 a 7, teoría y práctica).
- **Examen Libre:** Evaluación general teórico-práctica de las **7 unidades**.

> **⚠️ Atención al alcance exacto del código 3639 (Informática):**
> Si buscás parciales viejos de AM3 de UNLaM en Internet, verificá que sean de **Informática (3639)** o filtrá los temas. En otras ingenierías (Electrónica, Mecánica, Industrial) AM3 suele incluir EDO de 2.º orden, integrales triples, coordenadas polares/cilíndricas/esféricas y teoremas vectoriales (Green, Stokes, Gauss). **En 3639 NO entran esos temas**: EDO es solo de **primer orden** (lineales y exactas) e integrales múltiples son **integrales dobles en coordenadas cartesianas**.

---

## 2. Mapa de archivos de esta carpeta de estudio

Usá los materiales en este orden para estudiar semana a semana o preparar un final:

1. **Teoría completa por unidad** (`01_Teoria/`):
   - [Unidad 1 — Funciones de varias variables y topología](./01_Teoria/Unidad_1_Funciones_y_Topologia.md)
   - [Unidad 2 — Límite y continuidad](./01_Teoria/Unidad_2_Limite_y_Continuidad.md)
   - [Unidad 3 — Diferenciabilidad y regla de la cadena](./01_Teoria/Unidad_3_Diferenciabilidad.md)
   - [Unidad 4 — Funciones implícitas](./01_Teoria/Unidad_4_Funciones_Implicitas.md) *(clave para el TP y el Coloquio)*
   - [Unidad 5 — Taylor y extremos (libres y condicionados)](./01_Teoria/Unidad_5_Taylor_y_Extremos.md)
   - [Unidad 6 — Ecuaciones diferenciales ordinarias de 1.º orden](./01_Teoria/Unidad_6_Ecuaciones_Diferenciales.md)
   - [Unidad 7 — Integrales dobles cartesianas](./01_Teoria/Unidad_7_Integrales_Dobles.md)
2. **Ejercicios teóricos, demostraciones y contraejemplos** (`02_Ejercicios_Teoricos/`):
   - [Banco de Verdadero/Falso, demostraciones y contraejemplos](./02_Ejercicios_Teoricos/Banco_Teorico_VF_Demostraciones_y_Contraejemplos.md)
3. **Guías de ejercicios resueltos paso a paso** (`03_Ejercicios_Resueltos/`):
   - [Práctica 1 — Unidades 1, 2 y 3](./03_Ejercicios_Resueltos/Practica_01_Unidades_1_2_3.md)
   - [Práctica 2 — Unidad 4: Funciones implícitas y Guía para el TP/Coloquio](./03_Ejercicios_Resueltos/Practica_02_Unidad_4_Implicitas_y_Guia_TP.md)
   - [Práctica 3 — Unidad 5: Taylor y Extremos](./03_Ejercicios_Resueltos/Practica_03_Unidad_5_Taylor_y_Extremos.md)
   - [Práctica 4 — Unidades 6 y 7: EDO e Integrales Dobles](./03_Ejercicios_Resueltos/Practica_04_Unidades_6_7_EDO_y_Integrales.md)
4. **Resúmenes y simulacros de examen** (`04_Simulacros_y_Resumenes/`):
   - [Hoja de fórmulas y criterios rápidos](./04_Simulacros_y_Resumenes/Hoja_de_Formulas_y_Criterios.md)
   - [Simulacro de 2.ª Evaluación (Parcial presencial — U1, U3, U5, U6, U7)](./04_Simulacros_y_Resumenes/Simulacro_Parcial_Presencial.md)
   - [Simulacro de Examen Final Completo y Defensa de Coloquio](./04_Simulacros_y_Resumenes/Simulacro_Final_y_Coloquio.md)

---

## 3. Cronograma estratégico de 16 semanas (con checklist)

| Semana | Unidad | Contenidos de cursada | Objetivo práctico de la semana | Estado |
| :---: | :---: | :--- | :--- | :---: |
| **1** | U1 | Funciones escalares/vectoriales, dominio, topología, nivel, superficies. **Entrega consigna TP.** | Leer U1 + empezar esquema del TP de implícitas (parte de 1 variable). | [ ] |
| **2** | U1 | Cuádricas, curvas parametrizadas, composición. | Hacer ejercicios U1 de Práctica 1 + graficar en GeoGebra 3D. | [ ] |
| **3** | U2 y U3 | Límite doble, iterados, trayectorias, continuidad; derivadas parciales. | Hacer ejercicios U2 y parciales de Práctica 1. Memorizar contraejemplos de U2. | [ ] |
| **4** | U3 | Clase $C^1$, diferenciabilidad, plano tangente, recta normal, gradiente, derivadas direccionales. | Dominar diagrama de implicaciones de diferenciabilidad y ejercicios U3. | [ ] |
| **5** | U3 | Regla de la cadena Caso I; perpendicularidad gradiente-nivel. | Resolver ejercicios de cadena Caso I y planos tangentes a superficies de nivel. | [ ] |
| **6** | U3 y U4 | Regla de la cadena Caso II; derivación implícita de 1 ecuación. | Avanzar fuertemente el TP (sección $F(x,y)=0$ y $F(x,y,z)=0$). | [ ] |
| **7** | U4 | Sistemas de funciones implícitas; curvas implícitas, recta tangente y plano normal. | Completar el borrador completo del TP con sistemas y Jacobianos. | [ ] |
| **8** | U5 | Derivadas sucesivas, Schwarz, Polinomio de Taylor, extremos locales y ensilladura. | Resolver la mitad de Práctica 3 (Taylor + Hessiano) y revisar TP. | [ ] |
| **9** | U5 | Extremos condicionados, Multiplicadores de Lagrange, distancias a curvas. | Completar Práctica 3 + revisión final y prolijidad del TP evaluable. | [ ] |
| **10** | U6 | Problemas geométricos, EDO lineal de 1.º orden (homogénea/no homogénea), PVI, intervalos. **Entrega del TP.** | **Entregar el TP impecable.** Practicar EDO lineales y exactas. | [ ] |
| **11** | U6 | Aplicaciones de EDO y ejercitación (exactas + PVI + modelado). | Completar bloque de EDO de Práctica 4. | [ ] |
| **12** | U7 | Teorema de Fubini, regiones Tipo I/II, cambio de orden, volúmenes. **Devolución del TP.** | Practicar cambio de orden de integración + corregir observaciones del TP (si las hubiera). | [ ] |
| **13** | U7 | Ejercitación intensiva de integrales dobles. | Completar Práctica 4 + hacer el **Simulacro de Parcial** cronometrado (2,5 hs). | [ ] |
| **14** | U1,3,5,6,7 | **2.ª EVALUACIÓN (Parcial escrito presencial — 2,5 hs).** *(Reentrega TP si hubo obs.)* | Repasar Hoja de Fórmulas + errores comunes antes del parcial. | [ ] |
| **15** | U4 | Devolución de parciales + **COLOQUIO del TP de Función Implícita.** | Practicar defensa oral con el guion de preguntas de `Simulacro_Final_y_Coloquio.md`. | [ ] |
| **16** | — | **Recuperatorio** (solo 1 instancia: parcial escrito O TP/coloquio). | Refuerzo focalizado en la instancia a recuperar (o cierre de promoción). | [ ] |

---

## 4. Bibliografía oficial mapeada por unidad

No leas los libros de tapa a tapa: andá directamente a los capítulos que coinciden con el programa 3639.

### Bibliografía obligatoria (del programa oficial)
1. **Marsden, J. & Tromba, A.** — *Cálculo Vectorial* (3.ª ed., Pearson):
   - **U1–U2:** Cap. 2 (Secciones 2.1 y 2.2: geometría de funciones, límites y continuidad).
   - **U3:** Cap. 2 (Secciones 2.3 a 2.6: diferenciación, derivadas parciales, regla de la cadena, gradiente y derivadas direccionales) y Cap. 3 (Sección 3.1: trayectorias y curvas).
   - **U5:** Cap. 3 (Secciones 3.2 a 3.4: Taylor, extremos locales y Multiplicadores de Lagrange).
   - **U7:** Cap. 5 (Secciones 5.1 a 5.3: integrales dobles sobre rectángulos y regiones elementales, Fubini).
2. **Purcell, E., Varberg, D. & Rigdon, S.** — *Cálculo* (9.ª ed., Pearson):
   - **U1–U3:** Cap. 12 (derivadas parciales, límites, continuidad, diferenciabilidad, gradiente, regla de la cadena, plano tangente).
   - **U5:** Cap. 12 (secciones de máximos/mínimos y Lagrange).
   - **U7:** Cap. 13 (integrales dobles en coordenadas cartesianas).
3. **Pita Ruiz, Claudio** — *Cálculo Vectorial* (1.ª ed., Prentice-Hall):
   - **Excelente para U1 a U5**, especialmente por su rigor accesible en **Unidad 4 (Teorema de la Función Implícita para 1 ecuación y sistemas)** y matriz Jacobiana.
4. **Zill, Dennis G.** — *Ecuaciones Diferenciales con problemas de valores en la frontera* (6.ª ed., Thomson Learning):
   - **U6 (exclusivo y fundamental):**
     - Cap. 1: Introducción a EDO, PVI, Teorema de Existencia y Unicidad (Sección 1.2).
     - Cap. 2: Variables separables (2.2), Ecuaciones lineales de 1.º orden (2.3), Ecuaciones exactas (2.4).
     - Cap. 3: Modelado con EDO de primer orden (crecimiento, enfriamiento de Newton, mezclas, circuitos RL/RC).

### Bibliografía complementaria (para profundizar teoría o demostraciones de final/coloquio)
- **Apostol, Tom** — *Calculus Vol. 2* (Reverté): ideal para rigor teórico en diferenciabilidad (Cap. 8) y demostraciones formales para examen final o coloquio.
- **Minton, J.** — *Cálculo. Tomo 2* / **Bradley, G.** — *Cálculo de varias variables Vol. 2*: muy buenos para visualización y ejercicios extra de práctica.
- **Ledder, G.** — *Ecuaciones diferenciales: un enfoque modelado*: útil para problemas de aplicaciones de Unidad 6.

---

## 5. Recursos gratuitos y herramientas clave

1. **Libro interactivo recomendado explícitamente en el programa oficial:**
   - **Walter Mora F.** — *Cálculo en Varias Variables. Visualización interactiva* (TEC Costa Rica, acceso gratuito en PDF y formato interactivo):
     - Repositorio TEC Digital: https://tecdigital.tec.ac.cr/servicios/revistamatematica/
     - Sitio del autor con libros y gráficos 3D: https://wimate.org/cvv/
     - *Por qué sirve:* trae gráficos 3D limpios de cuádricas, trazas, planos tangentes, extremos y regiones de integración doble (U1, U3, U5 y U7).
2. **Campus oficial de la cátedra:**
   - **MIeL (UNLaM):** descargá las guías de trabajos prácticos oficiales de cada unidad, los videos grabados por los docentes y el enunciado exacto de tu TP evaluable. Aprovechá las **clases de consulta** y las **autoevaluaciones cada 2–3 semanas** que menciona el programa.
3. **Visualización y verificación de cuentas (¡usalo para estudiar, no solo para copiar respuestas!):**
   - **GeoGebra 3D** (https://www.geogebra.org/3d): imprescindible para graficar superficies cuádricas (U1), curvas de nivel, planos tangentes y rectas normales (U3 y U4), puntos silla/extremos (U5) y volúmenes en integrales dobles (U7).
   - **WolframAlpha** (https://www.wolframalpha.com/): para verificar derivadas parciales, Hessianos, multiplicadores de Lagrange, soluciones de EDO y resultados de integrales dobles.
   - **Paul's Online Math Notes** (https://tutorial.math.lamar.edu/): en inglés, pero con ejercicios paso a paso clarísimos en *Calculus III* (U1–U3, U5, U7) y *Differential Equations* (U6).
4. **Consejo para conseguir parciales viejos de UNLaM:**
   - Consultá el Drive/repositorio del Centro de Estudiantes del DIIT y buscá específicamente por código **3639** o por el nombre de cátedra (**Héctor Oscar López**). Cuando practiques parciales viejos, verificá que los temas coincidan con las 7 unidades del programa actual.

---

## 6. Reglas de oro para aprobar en primera vuelta

1. **No subestimes el TP de Función Implícita (U4):** vale la mitad de tu promoción. Empezalo desde la Semana 1, verificá **todas las hipótesis** del Teorema de la Función Implícita (continuidad de derivadas parciales, punto que pertenece a la ecuación, derivada/Jacobiano $\neq 0$) y preparate para explicar *por qué* cada hipótesis es necesaria en el coloquio oral.
2. **Dominá las relaciones de diferenciabilidad (U3):** en casi todo final y en muchas preguntas teóricas de parcial aparece una afirmación tramposa que mezcla continuidad, existencia de parciales, existencia de direccionales y diferenciabilidad. Estudiá el esquema y los contraejemplos de `02_Ejercicios_Teoricos/`.
3. **En Integrales Dobles (U7), SIEMPRE dibujá la región $D$ primero:** el 80% de los errores en U7 vienen de invertir límites de integración sin graficar la región en el plano $xy$.
4. **En EDO (U6), SIEMPRE verificá tu solución derivando y reemplazando:** toma 2 minutos y te asegura puntaje completo en el parcial. Además, no te olvides de indicar el **intervalo de definición** de la solución del PVI cuando la ecuación tiene discontinuidades en los coeficientes.
5. **En Extremos (U5), chequeá el dominio y la clasificación:** si el determinante Hessiano da $0$, **el criterio no decide** (nunca pongas "punto de ensilladura" cuando $H=0$); tenés que analizar el signo de $\Delta f = f(x,y) - f(x_0, y_0)$ por trayectorias.
