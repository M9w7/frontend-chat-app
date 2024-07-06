# Stufe 1: Baue die Angular App
FROM node:alpine AS build

WORKDIR /usr/src/app

# Kopiere package.json und package-lock.json
COPY package.json package-lock.json ./

# Installiere Abhängigkeiten
RUN npm install

# Installiere Angular CLI
RUN npm install -g @angular/cli

# Kopiere alle Dateien
COPY . .

# Baue die App im Produktionsmodus
RUN ng build --configuration production

# Stufe 2: Serviere die Angular App mit Nginx
FROM nginx:alpine

# Entferne die Standardkonfiguration und kopiere deine eigene Nginx-Konfiguration
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d

# Kopiere das Build-Output-Verzeichnis zu Nginx's HTML-Verzeichnis
COPY --from=build /usr/src/app/dist/frontend/browser /usr/share/nginx/html

# Öffne Port 4200
EXPOSE 4200

# Starte den Nginx Server
CMD ["nginx", "-g", "daemon off;"]
