# Use nginx to serve static files
FROM nginx:alpine
 
# Remove default nginx static files
RUN rm -rf /usr/share/nginx/html/*
 
# Copy React build files into nginx
COPY build/ /usr/share/nginx/html
 
# Expose port 80 inside container
EXPOSE 80
 
# Start nginx
CMD ["nginx", "-g", "daemon off;"]