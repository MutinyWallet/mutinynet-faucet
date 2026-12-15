# Use the official Node.js image as the base image
FROM node:24

# Set the working directory in the container
WORKDIR /app

# Copy package manifests and pnpm config into the container
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Install dependencies
RUN npm install -g pnpm && pnpm install

# Add the ARG directives for build-time environment variables
ARG VITE_FAUCET_API

# Copy the rest of the application files into the container
COPY . .

# Run the unit tests
RUN pnpm test

# Build the application with the environment variables
RUN VITE_FAUCET_API=$VITE_FAUCET_API \
    pnpm build

# Expose the port the application will run on
EXPOSE 3000

# Start the application
CMD ["pnpm", "start"]
