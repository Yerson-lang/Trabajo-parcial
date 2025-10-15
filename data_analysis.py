import pandas as pd
import numpy as np

# Configurar semilla para reproducibilidad
np.random.seed(42)

# Número de registros
n_records = 1500

# Generar datos sintéticos
data = {
    'ID_Estudiante': range(1, n_records + 1),
    'Edad': np.random.randint(12, 19, n_records),
    'Genero': np.random.choice(['M', 'F'], n_records),
    'Zona': np.random.choice(['Urbana', 'Rural'], n_records, p=[0.65, 0.35]),
    'Distancia_Colegio_km': np.round(np.random.exponential(3, n_records), 2),
    'Promedio_Notas': np.round(np.random.normal(13, 2.5, n_records), 2).clip(0, 20),
    'Asistencia_Porcentaje': np.round(np.random.normal(82, 12, n_records), 2).clip(0, 100),
    'Tareas_Entregadas_Porcentaje': np.round(np.random.normal(75, 15, n_records), 2).clip(0, 100),
    'Participacion_Clase': np.random.randint(1, 6, n_records),
    'Horas_Estudio_Semanal': np.round(np.random.gamma(3, 2, n_records), 1).clip(0, 40),
    'Ingreso_Familiar': np.random.choice(['Bajo', 'Medio', 'Alto'], n_records, p=[0.35, 0.45, 0.20]),
    'Nivel_Educativo_Padres': np.random.choice(['Primaria', 'Secundaria', 'Superior'], n_records, p=[0.30, 0.45, 0.25]),
    'Estudiante_Trabaja': np.random.choice(['Si', 'No'], n_records, p=[0.25, 0.75]),
    'Apoyo_Familiar': np.random.randint(1, 6, n_records),
    'Problemas_Disciplinarios': np.random.randint(0, 6, n_records),
    'Repitencias_Anteriores': np.random.choice([0, 1, 2, 3], n_records, p=[0.65, 0.20, 0.10, 0.05]),
    'Faltas_Injustificadas': np.random.poisson(3, n_records)
}

df = pd.DataFrame(data)

# Crear variable objetivo con lógica realista
# Factores de riesgo que aumentan probabilidad de abandono
riesgo_abandono = (
    (df['Promedio_Notas'] < 11).astype(int) * 0.25 +
    (df['Asistencia_Porcentaje'] < 70).astype(int) * 0.30 +
    (df['Tareas_Entregadas_Porcentaje'] < 60).astype(int) * 0.20 +
    (df['Estudiante_Trabaja'] == 'Si').astype(int) * 0.15 +
    (df['Apoyo_Familiar'] <= 2).astype(int) * 0.20 +
    (df['Problemas_Disciplinarios'] >= 3).astype(int) * 0.25 +
    (df['Repitencias_Anteriores'] >= 1).astype(int) * 0.20 +
    (df['Faltas_Injustificadas'] >= 5).astype(int) * 0.15 +
    (df['Ingreso_Familiar'] == 'Bajo').astype(int) * 0.10 +
    (df['Distancia_Colegio_km'] > 10).astype(int) * 0.10
)

# Normalizar y convertir a probabilidad
probabilidad_abandono = (riesgo_abandono / riesgo_abandono.max()).clip(0, 0.85)

# Generar variable objetivo con algo de aleatoriedad
df['Abandono'] = (np.random.random(n_records) < probabilidad_abandono).astype(int)

# Reordenar columnas para que Abandono esté al final
cols = [col for col in df.columns if col != 'Abandono'] + ['Abandono']
df = df[cols]

# Guardar CSV
df.to_csv('dataset_abandono_escolar.csv', index=False, encoding='utf-8')

# Mostrar estadísticas
print("=" * 70)
print("DATASET GENERADO: Predicción de Abandono Escolar")
print("=" * 70)
print(f"\n✅ Total de registros: {len(df)}")
print(f"✅ Total de variables: {len(df.columns)}")
print(f"\n📊 Distribución de la variable objetivo:")
print(df['Abandono'].value_counts())
print(f"\n📈 Porcentaje de abandono: {df['Abandono'].mean()*100:.2f}%")
print(f"\n🔍 Primeras 5 filas del dataset:\n")
print(df.head())
print(f"\n📋 Información del dataset:\n")
print(df.info())
print(f"\n📊 Estadísticas descriptivas:\n")
print(df.describe())
print("\n" + "=" * 70)
print("✅ Archivo guardado como: dataset_abandono_escolar.csv")
print("=" * 70)