
FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci --ignore-scripts

COPY . .

ARG VITE_BASE_URL=https://api.example.invalid
ARG VITE_GOOGLE_CLIENT_ID=placeholder.apps.googleusercontent.com
ARG VITE_RAZORPAY_KEY_ID=rzp_test_placeholder
ARG VITE_SUPER_ADMIN_ROUTE=admin-placeholder
ARG SKIP_PRERENDER=true

ENV VITE_BASE_URL=$VITE_BASE_URL \
    VITE_GOOGLE_CLIENT_ID=$VITE_GOOGLE_CLIENT_ID \
    VITE_RAZORPAY_KEY_ID=$VITE_RAZORPAY_KEY_ID \
    VITE_SUPER_ADMIN_ROUTE=$VITE_SUPER_ADMIN_ROUTE \
    SKIP_PRERENDER=$SKIP_PRERENDER

RUN npm run build

FROM nginx:1.27-alpine AS runtime


RUN rm -rf /etc/nginx/conf.d/default.conf && \
    printf 'pid /tmp/nginx.pid;\n\
worker_processes auto;\n\
error_log /dev/stderr warn;\n\
\n\
events {\n\
    worker_connections 1024;\n\
}\n\
\n\
http {\n\
    include /etc/nginx/mime.types;\n\
    default_type application/octet-stream;\n\
    access_log /dev/stdout;\n\
    sendfile on;\n\
    keepalive_timeout 65;\n\
\n\
    client_body_temp_path /tmp/client_temp;\n\
    proxy_temp_path /tmp/proxy_temp;\n\
    fastcgi_temp_path /tmp/fastcgi_temp;\n\
    uwsgi_temp_path /tmp/uwsgi_temp;\n\
    scgi_temp_path /tmp/scgi_temp;\n\
\n\
    server {\n\
        listen 8080;\n\
        server_name _;\n\
        root /usr/share/nginx/html;\n\
        index index.html;\n\
\n\
        location / {\n\
            try_files $uri $uri/ /index.html;\n\
        }\n\
    }\n\
}\n' > /etc/nginx/nginx.conf

COPY --from=builder /app/dist /usr/share/nginx/html


USER nginx

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
