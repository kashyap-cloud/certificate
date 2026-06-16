FROM nginx:alpine
WORKDIR /usr/share/nginx/html

# Copy the static files into the subpath folder
COPY . /usr/share/nginx/html/certificate

# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf
COPY vite-nginx.conf /etc/nginx/conf.d/nginx.conf

# Expose the port Nginx is listening on
EXPOSE 80

# Command to start Nginx
CMD ["nginx", "-g", "daemon off;"]
