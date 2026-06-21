# Use a slim, secure base image
FROM node:18-alpine

# Set secure working directory
WORKDIR /usr/src/app

# Copy dependency files
COPY package*.json ./

# Install production dependencies only (reduces vulnerabilities)
RUN npm ci --only=production

# Copy application source
COPY . .

# Run the container as a non-root user for security isolation
USER node

EXPOSE 5000

CMD ["node", "server.js"]