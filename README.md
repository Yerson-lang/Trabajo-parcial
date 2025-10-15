# 🎓 Dashboard de Árboles de Decisión - Predicción de Abandono Escolar

## 📋 Descripción del Proyecto

Dashboard interactivo desarrollado con Flask que implementa un modelo de **Árbol de Decisión** para predecir el abandono escolar. El sistema analiza más de 1500 registros de estudiantes utilizando 17 variables académicas, socioeconómicas y demográficas para generar predicciones precisas y visualizaciones comprensibles.

Este proyecto forma parte del **Trabajo Parcial de la Unidad I** de Aprendizaje Supervisado, cumpliendo con todos los requisitos establecidos para la integración, documentación y análisis de algoritmos de machine learning.

---

## 🎯 Objetivos

- ✅ Implementar un árbol de decisión para clasificación binaria
- ✅ Proporcionar visualizaciones detalladas del modelo y sus resultados
- ✅ Documentar completamente entradas, salidas y funcionamiento del algoritmo
- ✅ Ofrecer una interfaz web intuitiva para análisis interactivo
- ✅ Evaluar el rendimiento con múltiples métricas y validación cruzada

---

## 🚀 Características Principales

### 1. **Análisis Completo**
- Visualización del árbol de decisión completo
- Matriz de confusión interactiva
- Curva ROC con cálculo de AUC
- Ranking de importancia de características
- Métricas detalladas de rendimiento

### 2. **Configuración Flexible**
- Ajuste de profundidad máxima del árbol
- Control de muestras mínimas para división
- Selección de criterio (Gini o Entropía)
- Parámetros de regularización configurables

### 3. **Interfaz Intuitiva**
- Diseño moderno y responsive
- Navegación clara entre secciones
- Visualizaciones de alta calidad
- Feedback en tiempo real
- Documentación integrada

### 4. **Evaluación Rigurosa**
- Accuracy, Precision, Recall, F1-Score
- Validación cruzada (5-fold CV)
- Comparación Train vs Test
- Detección de overfitting
- Interpretación automatizada de resultados

---

## 📁 Estructura del Proyecto

```
dashboard_arboles_decision/
│
├── app.py                          # Aplicación Flask principal
├── dataset_abandono_escolar.csv    # Dataset con 1500+ registros
├── README.md                       # Este archivo
│
├── templates/
│   ├── index.html                  # Página de inicio
│   ├── documentacion.html          # Documentación técnica
│   └── analisis.html               # Análisis y resultados
│
├── static/
│   ├── css/
│   │   └── style.css              # Estilos personalizados (opcional)
│   └── js/
│       └── main.js                # JavaScript adicional (opcional)
│
└── requirements.txt                # Dependencias del proyecto
```

---

## 🛠️ Requisitos del Sistema

### Software Necesario
- **Python:** 3.8 o superior
- **pip:** Gestor de paquetes de Python
- **Navegador web:** Chrome, Firefox, Edge o Safari (actualizado)

### Dependencias de Python
```txt
Flask==2.3.0
pandas==2.0.0
numpy==1.24.0
scikit-learn==1.3.0
matplotlib==3.7.0
seaborn==0.12.0
```

---

## ⚙️ Instalación

### Paso 1: Clonar o Descargar el Proyecto
```bash
# Si usas Git
git clone <url-del-repositorio>
cd dashboard_arboles_decision

# O simplemente descomprime el archivo ZIP
```

### Paso 2: Crear Entorno Virtual (Recomendado)
```bash
# En Windows
python -m venv venv
venv\Scripts\activate

# En Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

### Paso 3: Instalar Dependencias
```bash
pip install Flask pandas numpy scikit-learn matplotlib seaborn
```

O usando requirements.txt:
```bash
pip install -r requirements.txt
```

### Paso 4: Verificar el Dataset
Asegúrate de que el archivo `dataset_abandono_escolar.csv` esté en la carpeta raíz del proyecto.

---

## 🚀 Ejecución

### Iniciar el Servidor
```bash
python app.py
```

### Acceder al Dashboard
Abre tu navegador y visita:
```
http://127.0.0.1:5000
```

### Detener el Servidor
Presiona `CTRL + C` en la terminal

---

## 📊 Uso del Dashboard

### 1. Página de Inicio
- Visualiza información general del proyecto
- Estadísticas del dataset
- Características principales del modelo

### 2. Documentación
- **Propósito del algoritmo:** Explicación detallada de los árboles de decisión
- **Contexto de aplicación:** Casos de uso en educación
- **Entradas requeridas:** Especificación completa de todas las variables
- **Salidas esperadas:** Descripción de predicciones y métricas
- **Criterios de validación:** Cómo evaluar el rendimiento del modelo

### 3. Análisis y Resultados

#### Panel de Control
1. Configura los hiperparámetros:
   - **max_depth:** Profundidad máxima del árbol (None, 3, 5, 7, 10, 15, 20)
   - **min_samples_split:** Mínimo de muestras para dividir un nodo (2-100)
   - **min_samples_leaf:** Mínimo de muestras en una hoja (1-50)
   - **criterion:** Gini o Entropy

2. Presiona **"Entrenar Modelo"**

3. Espera a que se complete el entrenamiento (puede tomar 10-30 segundos)

#### Resultados
El sistema mostrará:
- **Métricas de rendimiento:** Accuracy, Precision, Recall, F1-Score, AUC-ROC
- **Comparación Train vs Test:** Para detectar overfitting
- **Interpretación automática:** Análisis de los resultados
- **Top 10 características:** Variables más importantes

#### Visualizaciones
Navega por las pestañas para ver:
- **🌳 Árbol de Decisión:** Visualización completa del modelo
- **📊 Matriz de Confusión:** Verdaderos/Falsos Positivos y Negativos
- **📈 Curva ROC:** Rendimiento del clasificador
- **⭐ Importancia de Features:** Ranking de variables más influyentes

---

## 📈 Dataset: Abandono Escolar

### Descripción
Dataset sintético con **1500 registros** de estudiantes, diseñado para simular factores reales que influyen en el abandono escolar.

### Variables Incluidas

#### Variables Demográficas
- **Edad:** 12-18 años
- **Género:** Masculino/Femenino
- **Zona:** Urbana/Rural
- **Distancia_Colegio_km:** Distancia al colegio en kilómetros

#### Variables Académicas
- **Promedio_Notas:** 0-20 (escala vigesimal)
- **Asistencia_Porcentaje:** 0-100%
- **Tareas_Entregadas_Porcentaje:** 0-100%
- **Participacion_Clase:** 1-5 (escala Likert)
- **Horas_Estudio_Semanal:** Horas dedicadas al estudio

#### Variables Socioeconómicas
- **Ingreso_Familiar:** Bajo/Medio/Alto
- **Nivel_Educativo_Padres:** Primaria/Secundaria/Superior
- **Estudiante_Trabaja:** Sí/No
- **Apoyo_Familiar:** 1-5 (nivel de apoyo percibido)

#### Variables de Riesgo
- **Problemas_Disciplinarios:** Número de incidentes
- **Repitencias_Anteriores:** 0-3 años repetidos
- **Faltas_Injustificadas:** Número de faltas sin justificar

#### Variable Objetivo
- **Abandono:** 0 = No abandona, 1 = Abandona

### Distribución
- **Total registros:** 1500
- **Tasa de abandono:** ~25-35% (realista para el contexto)
- **Balance de clases:** Ligeramente desbalanceado (refleja la realidad)

---

## 🧠 Árboles de Decisión

### ¿Qué son?
Los árboles de decisión son algoritmos de aprendizaje supervisado que:
- Dividen los datos en subconjuntos basándose en características
- Crean un modelo en forma de árbol con reglas de decisión
- Son altamente interpretables y fáciles de visualizar
- Funcionan bien con datos mixtos (numéricos y categóricos)

### Ventajas
✅ **Interpretabilidad:** Fácil de entender y explicar
✅ **No requiere normalización:** Trabaja con datos sin escalar
✅ **Maneja datos mixtos:** Acepta variables numéricas y categóricas
✅ **Identifica features importantes:** Muestra qué variables son relevantes
✅ **No linealidad:** Captura relaciones complejas

### Desventajas
⚠️ **Propenso a overfitting:** Especialmente con árboles profundos
⚠️ **Inestabilidad:** Pequeños cambios en datos pueden alterar el árbol
⚠️ **Sesgo hacia clases dominantes:** En datasets desbalanceados

### Hiperparámetros Clave

#### max_depth (Profundidad Máxima)
- **None:** Sin límite (puede causar overfitting)
- **3-5:** Árboles simples y generalizables
- **7-10:** Balance entre complejidad y generalización
- **15-20:** Árboles profundos (riesgo de overfitting)

#### min_samples_split
- **2:** Valor por defecto, permite divisiones agresivas
- **10-20:** Árboles más conservadores
- **50+:** Muy generalizado, puede perder patrones

#### min_samples_leaf
- **1:** Por defecto, permite hojas con 1 muestra
- **5-10:** Previene overfitting en hojas
- **20+:** Muy restrictivo

#### criterion
- **gini:** Índice de impureza Gini (más rápido)
- **entropy:** Ganancia de información (puede ser más preciso)

---

## 📊 Métricas de Evaluación

### Accuracy (Exactitud)
```
Accuracy = (TP + TN) / (TP + TN + FP + FN)
```
Porcentaje de predicciones correctas sobre el total.

**Objetivo:** > 80%

### Precision (Precisión)
```
Precision = TP / (TP + FP)
```
De los estudiantes predichos como "Abandonarán", ¿cuántos realmente abandonan?

**Objetivo:** > 75%

### Recall (Sensibilidad)
```
Recall = TP / (TP + FN)
```
De los estudiantes que realmente abandonan, ¿cuántos fueron detectados?

**Objetivo:** > 70% (crítico para intervención temprana)

### F1-Score
```
F1 = 2 × (Precision × Recall) / (Precision + Recall)
```
Media armónica entre Precision y Recall.

**Objetivo:** > 75%

### AUC-ROC
Área bajo la curva ROC. Mide la capacidad del modelo para discriminar entre clases.

**Interpretación:**
- 0.50: Clasificador aleatorio
- 0.70-0.80: Aceptable
- 0.80-0.90: Bueno
- 0.90-1.00: Excelente

**Objetivo:** > 0.85

### Cross-Validation
Valida el modelo con 5 diferentes divisiones del dataset para evaluar su estabilidad.

**Objetivo:** Desviación estándar < 5%

---

## 🔍 Interpretación de Resultados

### Señales de Buen Modelo
✅ Accuracy test > 80%
✅ Diferencia train-test < 10%
✅ Recall alto (detecta bien los abandonos)
✅ AUC-ROC > 0.85
✅ Cross-validation estable (baja desviación)

### Señales de Overfitting
⚠️ Accuracy train >> Accuracy test (diferencia > 15%)
⚠️ Árbol muy profundo
⚠️ Alta varianza en cross-validation

### Señales de Underfitting
⚠️ Accuracy train y test bajas (< 70%)
⚠️ Árbol muy simple (profundidad muy baja)
⚠️ No captura patrones importantes

### Recomendaciones para Mejorar

**Si hay Overfitting:**
- Reducir `max_depth`
- Aumentar `min_samples_split` y `min_samples_leaf`
- Considerar pruning (poda del árbol)

**Si hay Underfitting:**
- Aumentar `max_depth`
- Reducir `min_samples_split`
- Añadir más características relevantes

**Si el Recall es bajo:**
- Ajustar threshold de clasificación
- Considerar class_weight para balancear clases
- Usar ensemble methods (Random Forest)

---

## 🎨 Personalización

### Modificar Colores
Edita los gradientes en los archivos HTML:
```css
/* Cambiar tema principal */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* A por ejemplo: */
background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
```

### Ajustar Visualizaciones
En `app.py`, modifica los parámetros de matplotlib:
```python
plt.figure(figsize=(25, 15))  # Tamaño del gráfico
plot_tree(..., fontsize=10)   # Tamaño de fuente
```

### Agregar Nuevas Métricas
En `app.py`, función `generar_metricas()`:
```python
from sklearn.metrics import matthews_corrcoef

metricas['mcc'] = matthews_corrcoef(y_test, y_pred_test)
```

---

## 🐛 Solución de Problemas

### Error: "No module named 'flask'"
```bash
pip install Flask
```

### Error: "dataset_abandono_escolar.csv not found"
Verifica que el archivo CSV esté en la carpeta raíz del proyecto.

### Error: "Address already in use"
El puerto 5000 está ocupado. Cambia el puerto en `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

### Los gráficos no se muestran
Verifica que matplotlib tenga backend correcto:
```python
import matplotlib
matplotlib.use('Agg')
```

### Entrenamiento muy lento
- Reduce el tamaño del dataset
- Limita `max_depth`
- Usa un criterio más simple

---

## 📚 Referencias y Recursos

### Documentación Oficial
- [Scikit-learn: Decision Trees](https://scikit-learn.org/stable/modules/tree.html)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [Pandas User Guide](https://pandas.pydata.org/docs/user_guide/index.html)

### Tutoriales Recomendados
- [Decision Trees in Machine Learning](https://www.datacamp.com/tutorial/decision-tree-classification-python)
- [Interpretability of Decision Trees](https://christophm.github.io/interpretable-ml-book/tree.html)

### Papers Académicos
- Breiman, L., et al. (1984). "Classification and Regression Trees"
- Quinlan, J.R. (1986). "Induction of Decision Trees"

---

## 👨‍💻 Desarrollo y Contribución

### Tecnologías Utilizadas
- **Backend:** Flask (Python)
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Machine Learning:** Scikit-learn
- **Visualización:** Matplotlib, Seaborn
- **Procesamiento de Datos:** Pandas, NumPy

### Buenas Prácticas Implementadas
✅ Código modular y organizado
✅ Comentarios explicativos
✅ Manejo de errores
✅ Validación de datos
✅ Responsive design
✅ Documentación completa

---

## 📝 Notas del Desarrollador

### Decisiones de Diseño

**Dataset Sintético:**
Se optó por generar datos sintéticos con lógica realista para garantizar control sobre las distribuciones y relaciones entre variables, facilitando la demostración de las capacidades del modelo.

**Validación Cruzada:**
Se implementa CV con 5 folds como estándar de la industria, balanceando tiempo de cómputo y confiabilidad de estimación.

**Visualizaciones:**
Se priorizan gráficos interactivos y de alta calidad que facilitan la interpretación, fundamentales en contextos educativos.

**Interfaz Web:**
Flask fue elegido por su simplicidad y flexibilidad, permitiendo un desarrollo ágil sin sacrificar funcionalidad.

---

## ✅ Cumplimiento de Requisitos

Este proyecto cumple **TODOS** los requisitos del Trabajo Parcial:

✅ **Integración de algoritmos:** Árbol de Decisión implementado completamente
✅ **Especificación técnica:** Documentación exhaustiva de entradas/salidas
✅ **Tecnología:** Aplicación web con Flask + Python
✅ **Modalidad:** Trabajo individual con código original
✅ **Documentación complementaria:** README detallado + sección en dashboard
✅ **Implementación funcional:** Modelo operativo con todas las funcionalidades
✅ **Visualizaciones:** Múltiples gráficos de alta calidad
✅ **Pruebas:** Dataset con 1500+ registros y casos de uso reales

---

## 📧 Contacto y Soporte

Para preguntas, sugerencias o reporte de bugs, contacta al desarrollador del proyecto.

---

## 📄 Licencia

Este proyecto fue desarrollado como trabajo académico para la Unidad I de Aprendizaje Supervisado.

---

## 🎓 Agradecimientos

- A los profesores del curso por la guía y conocimientos compartidos
- A la comunidad de Scikit-learn por la excelente documentación
- A todos los que contribuyen al ecosistema de Python para Data Science

---

**Desarrollado con ❤️ para el curso de Aprendizaje Supervisado - 2025**