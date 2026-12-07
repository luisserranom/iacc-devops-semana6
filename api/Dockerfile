
# 1. Imagen base con Python
FROM python:3.12-slim

# 2. Directorio de trabajo del contenedor
WORKDIR /app

# 3. Configuración del entorno Python
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# 4. Copiar dependencias
COPY requirements.txt .

# 5. Instalar Flask y Gunicorn
RUN pip install --no-cache-dir -r requirements.txt

# 6. Copiar el código de la API
COPY src/ ./src/

# 7. Crear un usuario sin privilegios root
RUN useradd --create-home --uid 10001 appuser

# 8. Ejecutar la aplicación como ese usuario
USER appuser

# 9. Documentar el puerto interno
EXPOSE 5000

# 10. Iniciar Flask mediante Gunicorn
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "--workers", "2", "src.app:app"]
