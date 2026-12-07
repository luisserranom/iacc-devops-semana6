
# 1. Imagen oficial de Nginx Alpine
FROM nginx:alpine

# 2. Copiar los archivos del frontend
COPY src/ /usr/share/nginx/html/

# 3. Copiar la configuración personalizada
COPY config/default.conf /etc/nginx/conf.d/default.conf

# 4. Documentar el puerto HTTP
EXPOSE 80

# 5. Iniciar Nginx
CMD ["nginx", "-g", "daemon off;"]
