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

RUN rm -rf /usr/share/nginx/html/* /etc/nginx/conf.d/default.conf && \
    mkdir -p /var/cache/nginx /var/run /etc/nginx/conf.d && \
    chown -R nginx:nginx /usr/share/nginx/html /var/cache/nginx /var/run /etc/nginx/conf.d && \
    touch /var/run/nginx.pid && chown nginx:nginx /var/run/nginx.pid

COPY --chown=nginx:nginx --from=builder /app/dist /usr/share/nginx/html

RUN printf 'server {\n\
    listen 8080;\n\
    server_name _;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
    location / {\n\
        try_files $uri $uri/ /index.html;\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf && chown nginx:nginx /etc/nginx/conf.d/default.conf

USER nginx

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]