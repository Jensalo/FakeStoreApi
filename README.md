# Prueba de Carga Automatizada - Login Service

## Descripción del Proyecto

Implementación de pruebas de carga automatizadas para el servicio de login de Fake Store API utilizando Apache JMeter. Este proyecto incluye configuración completa, ejecución automatizada y generación de reportes oficiales.

## Objetivos de la Prueba

Validar que el endpoint `https://fakestoreapi.com/auth/login` cumple con los siguientes criterios de rendimiento:

- **TPS (Transacciones por Segundo)**: ≥ 20
- **Tiempo de Respuesta Promedio**: ≤ 1.5 segundos
- **Tasa de Error**: < 3%

## Tecnologías y Versiones

### Requisitos del Sistema
- **Sistema Operativo**: Windows 10/11
- **PowerShell**: 5.1 o superior
- **Java**: JDK 8 o superior (requerido para JMeter)

### Tecnologías Utilizadas
- **Apache JMeter**: 5.6.3
- **Java**: Compatible con JDK 8+
- **PowerShell**: Para automatización y scripts
- **CSV**: Para parametrización de datos de usuarios

## Estructura del Proyecto

```
c:\Repos\Jmeter\
├── apache-jmeter-5.6.3\          # Instalación completa de JMeter
├── login_load_test_cli.jmx        # Plan de pruebas principal (compatible CLI)
├── users_data.csv                # Datos de usuarios parametrizados
├── comandos_jmeter.ps1           # Guía de comandos de ejecución
├── delivery_summary.ps1          # Script de resumen final
├── README.md                     # Esta documentación
├── conclusiones.txt              # Hallazgos y conclusiones
└── results\                      # Directorio de resultados
    ├── official_dashboard\        # Dashboard oficial JMeter (último)
    ├── verification_dashboard\    # Dashboard de verificación
    └── *.jtl                     # Archivos de resultados raw
```

## Instrucciones de Ejecución

### Paso 1: Verificar Prerequisitos

```powershell
# Verificar que Java está instalado
java -version

# Verificar que PowerShell funciona
$PSVersionTable.PSVersion
```

### Paso 2: Navegar al Directorio del Proyecto

```powershell
cd C:\Repos\Jmeter
```

### Paso 3: Ejecutar Prueba de Carga (Método Recomendado)

```powershell
# Comando completo: Ejecutar prueba + Generar dashboard oficial
.\apache-jmeter-5.6.3\bin\jmeter.bat -n -t login_load_test_cli.jmx -l results\test_$(Get-Date -Format 'yyyyMMdd_HHmmss').jtl -e -o results\dashboard_$(Get-Date -Format 'yyyyMMdd_HHmmss')
```

### Paso 4: Abrir Dashboard de Resultados

```powershell
# Abrir el dashboard más reciente
start results\dashboard_*\index.html
```

## Configuración de la Prueba

### Parámetros Configurados

- **Usuarios Concurrentes**: 60
- **Ramp-up Time**: 10 segundos
- **Iteraciones por Usuario**: 5
- **Timeout de Conexión**: 2 segundos
- **Timeout de Respuesta**: 2 segundos

### Datos de Prueba

El archivo `users_data.csv` contiene 5 usuarios de prueba:
- donero / ewedon
- kevinryan / kev02937@
- johnd / m38rmF$
- derek / jklg*_56
- mor_2314 / 83r5^_

## Comandos Útiles

### Ejecución Básica (Solo Prueba)
```powershell
.\apache-jmeter-5.6.3\bin\jmeter.bat -n -t login_load_test_cli.jmx -l results\test.jtl
```

### Ejecución con Dashboard
```powershell
.\apache-jmeter-5.6.3\bin\jmeter.bat -n -t login_load_test_cli.jmx -l results\test.jtl -e -o results\dashboard
```

### Ejecución y Apertura Automática
```powershell
.\apache-jmeter-5.6.3\bin\jmeter.bat -n -t login_load_test_cli.jmx -l results\test.jtl -e -o results\dashboard && start results\dashboard\index.html
```

### Ver Guía de Comandos
```powershell
.\comandos_jmeter.ps1
```

## Interpretación de Resultados

### Dashboard Oficial de JMeter

El dashboard oficial incluye:

1. **Test and Report Info**: Información general de la prueba
2. **APDEX (Application Performance Index)**: Índice de satisfacción del usuario
3. **Requests Summary**: Resumen de peticiones (total, éxitos, errores)
4. **Statistics**: Estadísticas detalladas por endpoint
5. **Error Summary**: Detalle de errores encontrados
6. **Response Time Percentiles**: Percentiles de tiempo de respuesta
7. **Response Time Over Time**: Evolución temporal del rendimiento
8. **Throughput Over Time**: TPS a lo largo de la ejecución

### Criterios de Aceptación

| Métrica | Objetivo | Estado |
|---------|----------|--------|
| TPS | ≥ 20 | Típicamente 23+ |
| Tiempo Promedio | ≤ 1.5s | Típicamente ~400ms |
| Tasa de Error | < 3% | Típicamente < 1% |

## Troubleshooting

### Problema: Java no encontrado
```bash
# Instalar Java JDK 8 o superior
# Verificar variable de entorno JAVA_HOME
```

### Problema: JMeter no ejecuta
```powershell
# Verificar que el path es correcto
ls .\apache-jmeter-5.6.3\bin\jmeter.bat

# Ejecutar con path absoluto si es necesario
C:\Repos\Jmeter\apache-jmeter-5.6.3\bin\jmeter.bat --version
```

### Problema: Errores en la prueba
- Verificar conectividad a internet
- Comprobar que `users_data.csv` existe y tiene el formato correcto
- Revisar que el endpoint `https://fakestoreapi.com/auth/login` está disponible

## Personalización

### Modificar Carga de Usuarios

Editar `login_load_test_cli.jmx`:
```xml
<stringProp name="ThreadGroup.num_threads">60</stringProp>  <!-- Usuarios -->
<stringProp name="ThreadGroup.ramp_time">10</stringProp>    <!-- Ramp-up -->
<stringProp name="LoopController.loops">5</stringProp>      <!-- Iteraciones -->
```

### Agregar Nuevos Usuarios

Editar `users_data.csv`:
```csv
username,password
nuevo_usuario,nueva_password
```

## Resultados Esperados

Con la configuración actual, se esperan los siguientes resultados:

- **Total de Peticiones**: 300 (60 usuarios × 5 iteraciones)
- **Duración Aproximada**: 13-15 segundos
- **TPS Esperado**: 20-25
- **Tiempo de Respuesta**: 300-500ms
- **Tasa de Error**: < 1%

## Soporte

Para modificaciones o troubleshooting:

1. Revisar logs en consola durante ejecución
2. Verificar archivos `.jtl` para detalles de errores
3. Consultar documentación oficial de JMeter: https://jmeter.apache.org/

---
**Versión**: 1.0  
**Fecha**: Agosto 2025  
**Autor**: Automatización de Pruebas de Carga
