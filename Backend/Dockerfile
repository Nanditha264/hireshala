# Use Node.js 24 Alpine as the base image for a lightweight and efficient container
FROM node:24-alpine AS base

# Set the working directory inside the container
WORKDIR /app

# Copy package files first to leverage Docker layer caching
# This helps avoid reinstalling dependencies when application code changes
COPY package*.json ./

# Install production dependencies only
# --ignore-scripts prevents execution of package lifecycle scripts
# Clean npm cache to reduce the final image size
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force

# Copy the application source code into the container
COPY . .

# Create a dedicated non-root user and group for security
# Set appropriate ownership of application files
RUN addgroup -S appgroup && \
    adduser -S appuser -G appgroup && \
    chown -R appuser:appgroup /app

# Run the application as a non-root user
USER appuser

# Set the default application port
ENV PORT=5000

# Document the application port
EXPOSE ${PORT}

# Start the Node.js application
CMD ["node", "server.js"]
