from flask import Flask, render_template, request, jsonify
import pandas as pd
import numpy as np
from sklearn.tree import DecisionTreeClassifier, plot_tree, export_text
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV
from sklearn.metrics import (accuracy_score, precision_score, recall_score, 
                            f1_score, confusion_matrix, classification_report,
                            roc_curve, roc_auc_score)
from sklearn.preprocessing import LabelEncoder
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import seaborn as sns
import io
import base64
from datetime import datetime
import warnings
warnings.filterwarnings('ignore')

app = Flask(__name__)

# Configuración
app.config['SECRET_KEY'] = 'tu_clave_secreta_aqui'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max

# Variables globales
df = None
model = None
X_train, X_test, y_train, y_test = None, None, None, None
label_encoders = {}
feature_names = []

def cargar_datos():
    """Carga y preprocesa el dataset"""
    global df, label_encoders
    try:
        df = pd.read_csv('dataset_abandono_escolar.csv')
        
        # Crear copia para encodear
        df_encoded = df.copy()
        
        # Encodear variables categóricas
        categorical_cols = ['Genero', 'Zona', 'Ingreso_Familiar', 
                          'Nivel_Educativo_Padres', 'Estudiante_Trabaja']
        
        for col in categorical_cols:
            if col in df_encoded.columns:
                le = LabelEncoder()
                df_encoded[col] = le.fit_transform(df_encoded[col].astype(str))
                label_encoders[col] = le
        
        return df_encoded
    except Exception as e:
        print(f"Error al cargar datos: {e}")
        return None

def entrenar_modelo(max_depth=None, min_samples_split=2, min_samples_leaf=1, criterion='gini'):
    """Entrena el modelo de árbol de decisión"""
    global model, X_train, X_test, y_train, y_test, feature_names
    
    df_encoded = cargar_datos()
    if df_encoded is None:
        return None
    
    # Separar características y objetivo
    X = df_encoded.drop(['Abandono', 'ID_Estudiante'], axis=1, errors='ignore')
    y = df_encoded['Abandono']
    feature_names = X.columns.tolist()
    
    # Dividir datos
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.3, random_state=42, stratify=y
    )
    
    # Crear y entrenar modelo
    model = DecisionTreeClassifier(
        max_depth=max_depth,
        min_samples_split=min_samples_split,
        min_samples_leaf=min_samples_leaf,
        criterion=criterion,
        random_state=42
    )
    model.fit(X_train, y_train)
    
    return model

def generar_metricas():
    """Genera todas las métricas del modelo"""
    if model is None:
        return None
    
    # Predicciones
    y_pred_train = model.predict(X_train)
    y_pred_test = model.predict(X_test)
    y_pred_proba = model.predict_proba(X_test)[:, 1]
    
    # Métricas
    metricas = {
        'train': {
            'accuracy': accuracy_score(y_train, y_pred_train),
            'precision': precision_score(y_train, y_pred_train),
            'recall': recall_score(y_train, y_pred_train),
            'f1': f1_score(y_train, y_pred_train)
        },
        'test': {
            'accuracy': accuracy_score(y_test, y_pred_test),
            'precision': precision_score(y_test, y_pred_test),
            'recall': recall_score(y_test, y_pred_test),
            'f1': f1_score(y_test, y_pred_test)
        },
        'confusion_matrix': confusion_matrix(y_test, y_pred_test).tolist(),
        'classification_report': classification_report(y_test, y_pred_test, output_dict=True),
        'roc_auc': roc_auc_score(y_test, y_pred_proba),
        'feature_importance': dict(zip(feature_names, model.feature_importances_.tolist()))
    }
    
    # Cross-validation
    cv_scores = cross_val_score(model, X_train, y_train, cv=5)
    metricas['cv_mean'] = cv_scores.mean()
    metricas['cv_std'] = cv_scores.std()
    
    return metricas

def generar_grafico_arbol():
    """Genera el gráfico del árbol de decisión"""
    if model is None:
        return None
    
    plt.figure(figsize=(25, 15))
    plot_tree(model, 
              feature_names=feature_names,
              class_names=['No Abandona', 'Abandona'],
              filled=True,
              rounded=True,
              fontsize=10)
    plt.title('Árbol de Decisión - Predicción de Abandono Escolar', fontsize=20, pad=20)
    
    # Convertir a base64
    buffer = io.BytesIO()
    plt.savefig(buffer, format='png', bbox_inches='tight', dpi=100)
    buffer.seek(0)
    image_base64 = base64.b64encode(buffer.read()).decode()
    plt.close()
    
    return image_base64

def generar_matriz_confusion():
    """Genera el gráfico de matriz de confusión"""
    if model is None:
        return None
    
    y_pred = model.predict(X_test)
    cm = confusion_matrix(y_test, y_pred)
    
    plt.figure(figsize=(8, 6))
    sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', 
                xticklabels=['No Abandona', 'Abandona'],
                yticklabels=['No Abandona', 'Abandona'])
    plt.title('Matriz de Confusión', fontsize=16)
    plt.ylabel('Real', fontsize=12)
    plt.xlabel('Predicho', fontsize=12)
    
    buffer = io.BytesIO()
    plt.savefig(buffer, format='png', bbox_inches='tight', dpi=100)
    buffer.seek(0)
    image_base64 = base64.b64encode(buffer.read()).decode()
    plt.close()
    
    return image_base64

def generar_curva_roc():
    """Genera la curva ROC"""
    if model is None:
        return None
    
    y_pred_proba = model.predict_proba(X_test)[:, 1]
    fpr, tpr, _ = roc_curve(y_test, y_pred_proba)
    auc = roc_auc_score(y_test, y_pred_proba)
    
    plt.figure(figsize=(8, 6))
    plt.plot(fpr, tpr, color='darkorange', lw=2, label=f'ROC curve (AUC = {auc:.3f})')
    plt.plot([0, 1], [0, 1], color='navy', lw=2, linestyle='--', label='Random')
    plt.xlim([0.0, 1.0])
    plt.ylim([0.0, 1.05])
    plt.xlabel('Tasa de Falsos Positivos', fontsize=12)
    plt.ylabel('Tasa de Verdaderos Positivos', fontsize=12)
    plt.title('Curva ROC', fontsize=16)
    plt.legend(loc="lower right")
    plt.grid(alpha=0.3)
    
    buffer = io.BytesIO()
    plt.savefig(buffer, format='png', bbox_inches='tight', dpi=100)
    buffer.seek(0)
    image_base64 = base64.b64encode(buffer.read()).decode()
    plt.close()
    
    return image_base64

def generar_importancia_features():
    """Genera el gráfico de importancia de características"""
    if model is None:
        return None
    
    importances = model.feature_importances_
    indices = np.argsort(importances)[::-1][:15]  # Top 15
    
    plt.figure(figsize=(10, 8))
    plt.barh(range(len(indices)), importances[indices], color='steelblue')
    plt.yticks(range(len(indices)), [feature_names[i] for i in indices])
    plt.xlabel('Importancia', fontsize=12)
    plt.title('Top 15 - Importancia de Características', fontsize=16)
    plt.gca().invert_yaxis()
    plt.grid(axis='x', alpha=0.3)
    
    buffer = io.BytesIO()
    plt.savefig(buffer, format='png', bbox_inches='tight', dpi=100)
    buffer.seek(0)
    image_base64 = base64.b64encode(buffer.read()).decode()
    plt.close()
    
    return image_base64

# RUTAS
@app.route('/')
def index():
    """Página principal"""
    return render_template('index.html')

@app.route('/documentacion')
def documentacion():
    """Página de documentación"""
    return render_template('documentacion.html')

@app.route('/analisis')
def analisis():
    """Página de análisis"""
    return render_template('analisis.html')

@app.route('/entrenar', methods=['POST'])
def entrenar():
    """Endpoint para entrenar el modelo"""
    try:
        data = request.get_json()
        
        # Parámetros
        max_depth = data.get('max_depth', None)
        if max_depth == 'None' or max_depth == '':
            max_depth = None
        else:
            max_depth = int(max_depth)
        
        min_samples_split = int(data.get('min_samples_split', 2))
        min_samples_leaf = int(data.get('min_samples_leaf', 1))
        criterion = data.get('criterion', 'gini')
        
        # Entrenar
        entrenar_modelo(max_depth, min_samples_split, min_samples_leaf, criterion)
        
        # Generar métricas y gráficos
        metricas = generar_metricas()
        
        response = {
            'success': True,
            'metricas': metricas,
            'mensaje': 'Modelo entrenado exitosamente'
        }
        
        return jsonify(response)
    
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/graficos', methods=['GET'])
def graficos():
    """Endpoint para generar todos los gráficos"""
    try:
        graficos_data = {
            'arbol': generar_grafico_arbol(),
            'confusion_matrix': generar_matriz_confusion(),
            'roc_curve': generar_curva_roc(),
            'feature_importance': generar_importancia_features()
        }
        
        return jsonify({'success': True, 'graficos': graficos_data})
    
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/predecir', methods=['POST'])
def predecir():
    """Endpoint para hacer predicciones individuales"""
    try:
        if model is None:
            return jsonify({'success': False, 'error': 'Modelo no entrenado'}), 400
        
        data = request.get_json()
        
        # Crear DataFrame con los datos de entrada
        input_data = pd.DataFrame([data])
        
        # Encodear variables categóricas
        for col, le in label_encoders.items():
            if col in input_data.columns:
                input_data[col] = le.transform(input_data[col].astype(str))
        
        # Predecir
        prediccion = model.predict(input_data)[0]
        probabilidad = model.predict_proba(input_data)[0]
        
        resultado = {
            'success': True,
            'prediccion': int(prediccion),
            'prediccion_texto': 'Abandona' if prediccion == 1 else 'No Abandona',
            'probabilidad_no_abandona': float(probabilidad[0]),
            'probabilidad_abandona': float(probabilidad[1])
        }
        
        return jsonify(resultado)
    
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/estadisticas')
def estadisticas():
    """Obtiene estadísticas del dataset"""
    try:
        if df is None:
            cargar_datos()
        
        stats = {
            'total_registros': len(df),
            'total_variables': len(df.columns),
            'abandono_count': df['Abandono'].value_counts().to_dict(),
            'abandono_porcentaje': float(df['Abandono'].mean() * 100),
            'variables': df.columns.tolist()
        }
        
        return jsonify({'success': True, 'estadisticas': stats})
    
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    print("=" * 70)
    print("🎓 DASHBOARD ÁRBOLES DE DECISIÓN - ABANDONO ESCOLAR")
    print("=" * 70)
    print("\n✅ Servidor iniciado en: http://127.0.0.1:5000")
    print("✅ Presiona CTRL+C para detener el servidor\n")
    print("=" * 70)
    
    app.run(debug=True, host='0.0.0.0', port=5000)