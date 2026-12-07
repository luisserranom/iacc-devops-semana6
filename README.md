
# Catálogo Documental Administrativo

## 1. Descripción del proyecto

Proyecto académico de DevOps correspondiente a la Unidad 2
de IACC.

La solución permite consultar un catálogo simulado de documentos
administrativos mediante una interfaz web conectada a una API REST.

El objetivo es aplicar integración continua, contenedores,
Infraestructura como Código y despliegue controlado.

## 2. Funcionalidades

- Consultar documentos administrativos.
- Visualizar títulos, códigos, categorías y descripciones.
- Buscar documentos por texto.
- Filtrar documentos por categoría.
- Consultar el estado de la API.
- Ejecutar la solución mediante Docker Compose.

El catálogo contiene nueve documentos simulados de las categorías
Formularios, Manuales y Políticas.

## 3. Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| HTML, CSS y JavaScript | Interfaz web |
| Nginx Alpine | Servidor web y proxy inverso |
| Python Flask | API REST |
| Gunicorn | Servidor de ejecución de Flask |
| Pytest | Pruebas automatizadas |
| Docker | Construcción y ejecución de contenedores |
| Docker Compose | Integración y configuración de servicios |
| Git | Control de versiones |
| GitHub Actions | Integración continua y deploy simulado |

## 4. Arquitectura

La aplicación utiliza dos servicios independientes:

- frontend: servidor Nginx que publica la interfaz.
- api: aplicación Flask que entrega documentos simulados.

Flujo de comunicación:

Navegador (localhost:8080)
        |
        v
Frontend Nginx (puerto 80)
        |
        | Red interna Docker
        v
API Flask (api:5000)
        |
        v
Respuesta JSON

Nginx utiliza el nombre de servicio "api" para comunicarse
con Flask dentro de Docker Compose.

El puerto 5000 no se publica directamente en el equipo anfitrión.

## 5. Estructura del proyecto

s6-proyecto-devops/
|
|-- api/
|   |-- src/
|   |   |-- __init__.py
|   |   `-- app.py
|   |-- tests/
|   |   `-- test_app.py
|   |-- Dockerfile
|   |-- requirements.txt
|   `-- requirements-dev.txt
|
|-- frontend/
|   |-- src/
|   |   |-- index.html
|   |   |-- styles.css
|   |   `-- app.js
|   |-- config/
|   |   `-- default.conf
|   `-- Dockerfile
|
|-- .github/
|   `-- workflows/
|       `-- ci-pipeline.yml
|
|-- compose.yaml
|-- .env.example
|-- .gitignore
`-- README.md

## 6. Requisitos previos

Para ejecutar el proyecto se necesita:

- Docker Desktop iniciado.
- Docker Compose disponible.
- Git, para clonar y versionar el repositorio.
- Visual Studio Code u otro editor de código.
- Navegador web.

Python local es opcional si solamente se utiliza Docker.
Para ejecutar Pytest fuera de Docker, se requiere Python.

## 7. Instalación y configuración

### 7.1 Obtener el proyecto

Clonar el repositorio desde GitHub o descargar su código fuente.

Abrir la carpeta principal en Visual Studio Code.

Los comandos siguientes deben ejecutarse desde la carpeta que
contiene el archivo compose.yaml.

### 7.2 Preparar variables de entorno

En Windows PowerShell:

    Copy-Item .env.example .env

El archivo .env permite definir valores locales de configuración.

El proyecto utiliza APP_ENV=local como configuración de ejemplo.

El archivo .env no debe publicarse en GitHub.

### 7.3 Validar Docker Compose

    docker compose config --quiet

Para visualizar la configuración interpretada:

    docker compose config

### 7.4 Construir e iniciar los servicios

    docker compose up -d --build

### 7.5 Comprobar los contenedores

    docker compose ps

Los servicios frontend y api deben encontrarse en ejecución
y alcanzar el estado healthy.

## 8. Acceso a la aplicación

Abrir en el navegador:

http://localhost:8080

Endpoints disponibles a través de Nginx:

- GET /health
- GET /api/documentos
- GET /api/documentos?categoria=Formularios

Ejemplos:

http://localhost:8080/health

http://localhost:8080/api/documentos

http://localhost:8080/api/documentos?categoria=Formularios

## 9. Verificar comunicación entre contenedores

Para comprobar la comunicación interna desde Nginx hacia Flask:

    docker compose exec frontend wget -qO- http://api:5000/health

La respuesta esperada contiene:

    {"service":"catalogo-api","status":"ok"}

Esta comprobación utiliza el nombre del servicio "api"
dentro de la red interna de Docker Compose.

## 10. Pruebas automatizadas

Las pruebas están implementadas mediante Pytest.

Desde la carpeta api, preparar el entorno de Python:

    python -m venv .venv

En Windows PowerShell, instalar las dependencias:

    .\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt

Ejecutar las pruebas:

    .\.venv\Scripts\python.exe -m pytest -v

Las pruebas comprueban:

1. El estado de la API.
2. La respuesta del catálogo completo.
3. La estructura de los documentos.
4. El filtro de Formularios.
5. El comportamiento de una categoría inexistente.
6. El rechazo de solicitudes POST no permitidas.

## 11. Logs y diagnóstico

Consultar registros de ambos servicios:

    docker compose logs --tail=30 api frontend

Consultar el estado de los servicios:

    docker compose ps

La configuración de Nginx permite dirigir las solicitudes
/api/ y /health al servicio Flask.

## 12. Seguridad

El proyecto aplica medidas iniciales de DevSecOps:

- El puerto 5000 de la API no está publicado al host.
- Los servicios se comunican mediante una red Docker interna.
- La API se ejecuta con un usuario sin privilegios root.
- Las variables locales se separan mediante .env.
- .gitignore excluye archivos locales y temporales.
- Las imágenes utilizan bases Python slim y Nginx Alpine.
- Docker Compose comprueba la salud de los servicios.

El proyecto no incorpora credenciales reales.

Las variables de entorno locales no sustituyen a un gestor
especializado de secretos en entornos productivos.

## 13. Persistencia y volúmenes

Docker Compose define el volumen cache_nginx.

Este volumen permite administrar archivos temporales de Nginx.

El catálogo de documentos es simulado y se encuentra definido
en el código Python, por lo que no utiliza una base de datos.

El volumen no representa una copia de seguridad del catálogo.

## 14. Integración continua

El archivo .github/workflows/ci-pipeline.yml define el pipeline.

Se configura para ejecutarse mediante:

- push hacia main.
- pull_request hacia main.

El pipeline considera las etapas:

1. Validate: validar compose.yaml.
2. Test: ejecutar las pruebas de Pytest.
3. Build: construir los contenedores y comprobar la integración.
4. Deploy simulado: mostrar el procedimiento de despliegue.

La etapa de deploy no publica servicios en servidores externos.

## 15. Estrategia de despliegue controlado

Antes de desplegar una nueva versión, deben completarse
satisfactoriamente las validaciones y las pruebas.

El procedimiento local es:

    docker compose config --quiet
    docker compose up -d --build
    docker compose ps

Después se deben comprobar los endpoints /health y
/api/documentos.

En caso de falla, se debe identificar una versión anterior
estable, restaurar sus archivos versionados y reconstruir
los servicios mediante Docker Compose.

Este procedimiento representa una estrategia básica de
despliegue controlado en un entorno simulado.

## 16. Detención del entorno

Detener y eliminar los contenedores y redes del proyecto:

    docker compose down

Para eliminar también los volúmenes:

    docker compose down -v

El segundo comando debe utilizarse con precaución, porque
elimina datos persistentes de los volúmenes correspondientes.

## 17. Mejoras futuras

- Incorporar una base de datos persistente.
- Agregar autenticación y autorización.
- Implementar análisis de vulnerabilidades de imágenes.
- Mejorar el monitoreo y la observabilidad.
- Incorporar controles adicionales de seguridad en CI.
- Automatizar estrategias de rollback más avanzadas.

## 18. Alcance académico

El proyecto funciona en un entorno local simulado.

No requiere servicios Cloud, infraestructura institucional
ni despliegue a servidores externos.


## 19. Verificaciones realizadas durante el laboratorio

Durante el desarrollo del proyecto se realizaron las siguientes
comprobaciones en el entorno local:

- Validación de compose.yaml mediante Docker Compose.
- Ejecución de los servicios frontend y api con estado healthy.
- Comunicación interna desde Nginx hacia Flask mediante api:5000.
- Respuesta correcta del endpoint /health.
- Consulta del catálogo de nueve documentos simulados.
- Ejecución de seis pruebas automatizadas con Pytest.

El pipeline de GitHub Actions también completó correctamente
su primera ejecución en la rama main.

Las pruebas automatizadas permiten detectar errores antes
de integrar nuevas modificaciones al proyecto.
