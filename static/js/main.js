// ========================================
// DASHBOARD ÁRBOLES DE DECISIÓN - MAIN.JS
// ========================================

// Variables globales
let currentModel = null;
let currentGraphs = null;

// ========================================
// UTILIDADES
// ========================================

/**
 * Formatea un número decimal como porcentaje
 * @param {number} value - Valor decimal (0-1)
 * @returns {string} Porcentaje formateado
 */
function formatPercent(value) {
    return (value * 100).toFixed(2) + '%';
}

/**
 * Formatea un número con decimales
 * @param {number} value - Valor numérico
 * @param {number} decimals - Número de decimales
 * @returns {string} Número formateado
 */
function formatNumber(value, decimals = 2) {
    return parseFloat(value).toFixed(decimals);
}

/**
 * Muestra un mensaje de alerta
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de alerta (success, error, info, warning)
 */
function showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alertContainer');
    if (!alertContainer) return;

    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };

    const titles = {
        success: 'Éxito',
        error: 'Error',
        info: 'Información',
        warning: 'Advertencia'
    };

    const alertHTML = `
        <div class="alert alert-${type}">
            <strong>${icons[type]} ${titles[type]}:</strong> ${message}
        </div>
    `;

    alertContainer.innerHTML = alertHTML;

    // Auto-ocultar después de 5 segundos
    setTimeout(() => {
        if (alertContainer) {
            alertContainer.innerHTML = '';
        }
    }, 5000);
}

/**
 * Muestra un indicador de carga
 * @param {string} containerId - ID del contenedor donde mostrar el loading
 * @param {string} message - Mensaje opcional
 */
function showLoading(containerId = 'resultsContainer', message = 'Cargando...') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>${message}</p>
            <p style="color: #a0aec0; margin-top: 10px;">Esto puede tomar unos segundos</p>
        </div>
    `;
}

/**
 * Scroll suave a un elemento
 * @param {string} elementId - ID del elemento
 */
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ========================================
// MANEJO DE TABS
// ========================================

/**
 * Cambia entre tabs de visualización
 * @param {string} tabName - Nombre del tab a activar
 */
function showTab(tabName) {
    // Ocultar todos los contenidos
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Desactivar todos los tabs
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Activar tab seleccionado
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Activar el botón del tab clickeado
    event.target.classList.add('active');
}

// ========================================
// INTERPRETACIÓN DE RESULTADOS
// ========================================

/**
 * Interpreta las métricas del modelo
 * @param {object} metricas - Object con las métricas del modelo
 * @returns {string} HTML con la interpretación
 */
function interpretarResultados(metricas) {
    const interpretaciones = [];

    // Evaluar Accuracy
    if (metricas.test.accuracy > 0.90) {
        interpretaciones.push('✅ <strong>Excelente accuracy</strong> (>90%). El modelo es muy preciso en sus predicciones.');
    } else if (metricas.test.accuracy > 0.80) {
        interpretaciones.push('✅ <strong>Buena accuracy</strong> (>80%). Rendimiento aceptable para producción.');
    } else if (metricas.test.accuracy > 0.70) {
        interpretaciones.push('⚠️ <strong>Accuracy moderada</strong> (70-80%). Considera ajustar hiperparámetros.');
    } else {
        interpretaciones.push('❌ <strong>Accuracy baja</strong> (<70%). El modelo necesita mejoras significativas.');
    }

    // Evaluar Overfitting
    const diff = Math.abs(metricas.train.accuracy - metricas.test.accuracy);
    if (diff > 0.15) {
        interpretaciones.push('⚠️ <strong>Overfitting significativo</strong>. La diferencia entre train y test es >15%. Reduce la profundidad del árbol.');
    } else if (diff > 0.10) {
        interpretaciones.push('⚠️ <strong>Posible overfitting</strong>. La diferencia entre train y test es >10%. Considera ajustar hiperparámetros.');
    } else {
        interpretaciones.push('✅ <strong>Buen balance</strong>. No hay signos de overfitting significativo. El modelo generaliza bien.');
    }

    // Evaluar Recall
    if (metricas.test.recall > 0.85) {
        interpretaciones.push('✅ <strong>Excelente recall</strong> (>85%). El modelo detecta muy bien los casos de abandono.');
    } else if (metricas.test.recall > 0.70) {
        interpretaciones.push('✅ <strong>Buen recall</strong> (>70%). Capacidad aceptable de detección de abandonos.');
    } else {
        interpretaciones.push('⚠️ <strong>Recall bajo</strong> (<70%). El modelo no detecta bien los casos de abandono. Ajusta el threshold o parámetros.');
    }

    // Evaluar Precision
    if (metricas.test.precision > 0.85) {
        interpretaciones.push('✅ <strong>Excelente precision</strong> (>85%). Pocas falsas alarmas.');
    } else if (metricas.test.precision > 0.70) {
        interpretaciones.push('✅ <strong>Buena precision</strong> (>70%). Nivel aceptable de falsas alarmas.');
    }

    // Evaluar AUC-ROC
    if (metricas.roc_auc > 0.90) {
        interpretaciones.push('✅ <strong>Excelente capacidad de discriminación</strong> (AUC>0.90). El modelo separa muy bien las clases.');
    } else if (metricas.roc_auc > 0.80) {
        interpretaciones.push('✅ <strong>Buena capacidad de discriminación</strong> (AUC>0.80).');
    } else if (metricas.roc_auc > 0.70) {
        interpretaciones.push('⚠️ <strong>Capacidad moderada de discriminación</strong> (AUC 0.70-0.80).');
    }

    // Evaluar Cross-Validation
    if (metricas.cv_std < 0.05) {
        interpretaciones.push('✅ <strong>Modelo estable</strong>. Baja variabilidad en validación cruzada (σ<0.05).');
    } else if (metricas.cv_std < 0.10) {
        interpretaciones.push('✅ <strong>Estabilidad aceptable</strong>. Variabilidad moderada en validación cruzada.');
    } else {
        interpretaciones.push('⚠️ <strong>Alta variabilidad</strong>. El modelo es inconsistente entre folds. Considera más datos o ajustar parámetros.');
    }

    return interpretaciones.join('<br><br>');
}

// ========================================
// VISUALIZACIÓN DE MÉTRICAS
// ========================================

/**
 * Muestra las métricas del modelo
 * @param {object} metricas - Objeto con todas las métricas
 */
function displayMetrics(metricas) {
    const html = `
        <h3>📊 Métricas de Rendimiento</h3>
        
        <div class="metrics-grid">
            <div class="metric-box">
                <div class="metric-value">${formatPercent(metricas.test.accuracy)}</div>
                <div class="metric-label">Accuracy (Test)</div>
            </div>
            <div class="metric-box">
                <div class="metric-value">${formatPercent(metricas.test.precision)}</div>
                <div class="metric-label">Precision (Test)</div>
            </div>
            <div class="metric-box">
                <div class="metric-value">${formatPercent(metricas.test.recall)}</div>
                <div class="metric-label">Recall (Test)</div>
            </div>
            <div class="metric-box">
                <div class="metric-value">${formatPercent(metricas.test.f1)}</div>
                <div class="metric-label">F1-Score (Test)</div>
            </div>
            <div class="metric-box">
                <div class="metric-value">${formatPercent(metricas.roc_auc)}</div>
                <div class="metric-label">AUC-ROC</div>
            </div>
            <div class="metric-box">
                <div class="metric-value">${formatPercent(metricas.cv_mean)}</div>
                <div class="metric-label">Cross-Validation (μ)</div>
            </div>
        </div>
        
        <h3>📋 Comparación Train vs Test</h3>
        <table class="comparison-table">
            <thead>
                <tr>
                    <th>Métrica</th>
                    <th>Train</th>
                    <th>Test</th>
                    <th>Diferencia</th>
                    <th>Estado</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>Accuracy</strong></td>
                    <td>${formatPercent(metricas.train.accuracy)}</td>
                    <td>${formatPercent(metricas.test.accuracy)}</td>
                    <td>${formatPercent(Math.abs(metricas.train.accuracy - metricas.test.accuracy))}</td>
                    <td>${getStatusBadge(metricas.train.accuracy, metricas.test.accuracy)}</td>
                </tr>
                <tr>
                    <td><strong>Precision</strong></td>
                    <td>${formatPercent(metricas.train.precision)}</td>
                    <td>${formatPercent(metricas.test.precision)}</td>
                    <td>${formatPercent(Math.abs(metricas.train.precision - metricas.test.precision))}</td>
                    <td>${getStatusBadge(metricas.train.precision, metricas.test.precision)}</td>
                </tr>
                <tr>
                    <td><strong>Recall</strong></td>
                    <td>${formatPercent(metricas.train.recall)}</td>
                    <td>${formatPercent(metricas.test.recall)}</td>
                    <td>${formatPercent(Math.abs(metricas.train.recall - metricas.test.recall))}</td>
                    <td>${getStatusBadge(metricas.train.recall, metricas.test.recall)}</td>
                </tr>
                <tr>
                    <td><strong>F1-Score</strong></td>
                    <td>${formatPercent(metricas.train.f1)}</td>
                    <td>${formatPercent(metricas.test.f1)}</td>
                    <td>${formatPercent(Math.abs(metricas.train.f1 - metricas.test.f1))}</td>
                    <td>${getStatusBadge(metricas.train.f1, metricas.test.f1)}</td>
                </tr>
            </tbody>
        </table>
        
        <div class="info-card">
            <h4>🔍 Interpretación de Resultados</h4>
            <p>${interpretarResultados(metricas)}</p>
        </div>
        
        <h3>⭐ Top 10 - Características Más Importantes</h3>
        <div id="featureImportanceList"></div>
    `;

    document.getElementById('resultsContainer').innerHTML = html;

    // Mostrar importancia de características
    displayFeatureImportance(metricas.feature_importance);
}

/**
 * Obtiene un badge de estado según la diferencia train-test
 * @param {number} train - Valor de train
 * @param {number} test - Valor de test
 * @returns {string} HTML del badge
 */
function getStatusBadge(train, test) {
    const diff = Math.abs(train - test);
    if (diff < 0.05) {
        return '<span style="color: #10b981; font-weight: bold;">✅ Excelente</span>';
    } else if (diff < 0.10) {
        return '<span style="color: #3b82f6; font-weight: bold;">✅ Bueno</span>';
    } else if (diff < 0.15) {
        return '<span style="color: #f59e0b; font-weight: bold;">⚠️ Moderado</span>';
    } else {
        return '<span style="color: #ef4444; font-weight: bold;">❌ Overfitting</span>';
    }
}

/**
 * Muestra la importancia de características
 * @param {object} importance - Objeto con la importancia de cada característica
 */
function displayFeatureImportance(importance) {
    // Ordenar por importancia
    const sorted = Object.entries(importance)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

    const maxValue = sorted[0][1];

    let html = '';
    sorted.forEach(([feature, value], index) => {
        const percentage = (value / maxValue) * 100;
        const color = getFeatureColor(index);

        html += `
            <div class="feature-importance-item" style="animation-delay: ${index * 0.1}s;">
                <div class="feature-name">${feature}</div>
                <div class="feature-bar" style="width: ${percentage}%; background: ${color};"></div>
                <div class="feature-value">${(value * 100).toFixed(2)}%</div>
            </div>
        `;
    });

    document.getElementById('featureImportanceList').innerHTML = html;
}

/**
 * Obtiene un color para la barra de importancia
 * @param {number} index - Índice del feature
 * @returns {string} Color CSS
 */
function getFeatureColor(index) {
    const colors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
        'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        'linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)'
    ];
    return colors[index % colors.length];
}

// ========================================
// CARGA DE GRÁFICOS
// ========================================

/**
 * Carga todos los gráficos del modelo
 */
async function loadGraphs() {
    try {
        showLoading('arbolGraph', 'Generando visualizaciones...');

        const response = await fetch('/graficos');
        const data = await response.json();

        if (data.success) {
            const graficos = data.graficos;

            // Árbol de decisión
            document.getElementById('arbolGraph').innerHTML =
                `<img src="data:image/png;base64,${graficos.arbol}" alt="Árbol de Decisión">`;

            // Matriz de confusión
            document.getElementById('confusionGraph').innerHTML =
                `<img src="data:image/png;base64,${graficos.confusion_matrix}" alt="Matriz de Confusión">`;

            // Curva ROC
            document.getElementById('rocGraph').innerHTML =
                `<img src="data:image/png;base64,${graficos.roc_curve}" alt="Curva ROC">`;

            // Importancia de características
            document.getElementById('importanciaGraph').innerHTML =
                `<img src="data:image/png;base64,${graficos.feature_importance}" alt="Importancia de Features">`;

            // Mostrar panel de visualizaciones
            document.getElementById('visualizationsPanel').style.display = 'block';

            // Guardar gráficos en variable global
            currentGraphs = graficos;
        } else {
            showAlert('Error al cargar gráficos: ' + data.error, 'error');
        }
    } catch (error) {
        console.error('Error al cargar gráficos:', error);
        showAlert('Error de conexión al cargar las visualizaciones', 'error');
    }
}

// ========================================
// ENTRENAMIENTO DEL MODELO
// ========================================

/**
 * Maneja el envío del formulario de entrenamiento
 */
async function handleTrainSubmit(e) {
    e.preventDefault();

    // Obtener valores del formulario
    const formData = {
        max_depth: document.getElementById('max_depth').value,
        min_samples_split: document.getElementById('min_samples_split').value,
        min_samples_leaf: document.getElementById('min_samples_leaf').value,
        criterion: document.getElementById('criterion').value
    };

    // Mostrar loading
    showLoading('resultsContainer', 'Entrenando modelo...');

    // Deshabilitar botón
    const btn = document.getElementById('trainBtn');
    btn.disabled = true;
    btn.textContent = '⏳ Entrenando...';

    try {
        // Entrenar modelo
        const response = await fetch('/entrenar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (data.success) {
            currentModel = data.metricas;

            // Mostrar métricas
            displayMetrics(data.metricas);

            // Cargar gráficos
            await loadGraphs();

            // Mostrar alerta de éxito
            showAlert('Modelo entrenado exitosamente con los parámetros configurados', 'success');

            // Scroll suave a resultados
            setTimeout(() => {
                smoothScrollTo('resultsContainer');
            }, 300);
        } else {
            showAlert('Error al entrenar el modelo: ' + data.error, 'error');
            document.getElementById('resultsContainer').innerHTML = `
                <div class="alert alert-error">
                    <strong>❌ Error:</strong> No se pudo entrenar el modelo. ${data.error}
                </div>
            `;
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error de conexión con el servidor', 'error');
        document.getElementById('resultsContainer').innerHTML = `
            <div class="alert alert-error">
                <strong>❌ Error:</strong> No se pudo conectar con el servidor. Verifica que el servidor Flask esté ejecutándose.
            </div>
        `;
    } finally {
        // Rehabilitar botón
        btn.disabled = false;
        btn.textContent = '🚀 Entrenar Modelo';
    }
}

// ========================================
// CARGA DE ESTADÍSTICAS
// ========================================

/**
 * Carga las estadísticas del dataset
 */
async function loadStatistics() {
    try {
        const response = await fetch('/estadisticas');
        const data = await response.json();

        if (data.success) {
            const stats = data.estadisticas;

            // Actualizar estadísticas en el dashboard
            const statsContainer = document.getElementById('statsContainer');
            if (statsContainer) {
                const abandonoRate = stats.abandono_porcentaje || 0;
                statsContainer.innerHTML = `
                    <div class="stat-card">
                        <div class="stat-value">${stats.total_registros || '1500+'}</div>
                        <div class="stat-label">Estudiantes</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${stats.total_variables || '17'}</div>
                        <div class="stat-label">Variables</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${abandonoRate.toFixed(1)}%</div>
                        <div class="stat-label">Tasa Abandono</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">95%+</div>
                        <div class="stat-label">Precisión</div>
                    </div>
                `;
            }
        }
    } catch (error) {
        console.error('Error al cargar estadísticas:', error);
    }
}

// ========================================
// INICIALIZACIÓN
// ========================================

/**
 * Inicializa la aplicación cuando el DOM está listo
 */
function initApp() {
    console.log('🎓 Dashboard de Árboles de Decisión iniciado');

    // Cargar estadísticas si estamos en la página principal
    if (document.getElementById('statsContainer')) {
        loadStatistics();
    }

    // Configurar event listener del formulario de entrenamiento
    const trainForm = document.getElementById('trainForm');
    if (trainForm) {
        trainForm.addEventListener('submit', handleTrainSubmit);
    }

    // Animaciones de entrada
    animateOnScroll();
}

/**
 * Añade animaciones cuando los elementos son visibles
 */
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    // Observar elementos animables
    document.querySelectorAll('.feature-card, .stat-card, .metric-box').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Exportar funciones para uso global
window.showTab = showTab;
window.formatPercent = formatPercent;
window.formatNumber = formatNumber;