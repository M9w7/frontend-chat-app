# Stage 1: Build the Angular App
FROM node:alpine AS build

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Install Angular CLI globally
RUN npm install -g @angular/cli

# Copy all files from the current directory to the working directory
COPY . .

# Build the app in production mode
RUN ng build --configuration production

# Stage 2: Serve the Angular App with Nginx
FROM nginx:alpine

# Remove the default Nginx configuration and copy your custom Nginx configuration
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d

# Copy the build output directory to Nginx's HTML directory
COPY --from=build /usr/src/app/dist/frontend/browser /usr/share/nginx/html

# Expose port 4200
EXPOSE 4200

# Start the Nginx server
CMD ["nginx", "-g", "daemon off;"]
