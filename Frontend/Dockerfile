
# --------------------------------------------------
# Stage 1: Build the React application using Vite
# --------------------------------------------------
FROM node:24-alpine AS builder

# Set the working directory inside the container
WORKDIR /app

# Copy package files first to leverage Docker layer caching
COPY package*.json ./

# Install dependencies required for the application build
RUN npm ci --ignore-scripts

# Copy the application source code into the container
COPY . .

# Define build-time environment variables
# These values are embedded into the frontend bundle during the build process
ARG VITE_BASE_URL=https://api.example.invalid
ARG VITE_GOOGLE_CLIENT_ID=placeholder.apps.googleusercontent.com
ARG VITE_RAZORPAY_KEY_ID=rzp_test_placeholder
ARG VITE_SUPER_ADMIN_ROUTE=admin-placeholder
ARG SKIP_PRERENDER=true

# Make build-time arguments available to the Vite build process
ENV VITE_BASE_URL=${VITE_BASE_URL} \
    VITE_GOOGLE_CLIENT_ID=${VITE_GOOGLE_CLIENT_ID} \
    VITE_RAZORPAY_KEY_ID=${VITE_RAZORPAY_KEY_ID} \
    VITE_SUPER_ADMIN_ROUTE=${VITE_SUPER_ADMIN_ROUTE} \
    SKIP_PRERENDER=${SKIP_PRERENDER}

# Build the optimized production assets
RUN npm run build


# --------------------------------------------------
# Stage 2: Serve the production build using Nginx
# --------------------------------------------------
FROM nginx:1.27-alpine AS runtime

# Remove the default Nginx static content
RUN rm -rf /usr/share/nginx/html/*

# Copy the production build artifacts from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Configure Nginx to serve the React application
# Enable SPA routing by redirecting unknown routes to index.html
RUN printf 'server {\n\
    listen 80;\n\
    server_name _;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
    location / {\n\
        try_files $uri $uri/ /index.html;\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf

# Expose the HTTP port
EXPOSE 80

# Start Nginx in the foreground to keep the container running
CMD ["nginx", "-g", "daemon off;"]
