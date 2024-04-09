# Frontend

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.3.2.

## Local development

For Angular to work, `npm install` must be executed once

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.


# Docker for Production Mode
For this step u need Docker.

For Docker image creation, run `docker build -t frontend .`. 

To launch the Docker container from the image run `docker run -d -p 4200:4200 frontend`.

# Development in a Docker container
Quick guide to developing in a Docker container in Visual Studio Code


To do this, the Remote Explorer plugin must be installed in Visual Studio Code

```
mkdir .devcontainer
cd .devcontainer
touch devcontainer.json
touch docker-compose.yml
touch Dockerfile
```

Sample devcontainer.json
```
{
    "name": "Frontend Development Container",
    "dockerComposeFile": "docker-compose.yml",
    "service": "frontend",
    "workspaceFolder": "/usr/src/app",
    "settings": {
        "terminal.integrated.defaultProfile.linux": "bash"
    },
    "forwardPorts": [4200]
}
```

Sample docker-compose.yml
```
version: '3.8'
services:
  frontend:
    container_name: frontend_dev_container
    build:
      context: ..
      dockerfile: ./.devcontainer/Dockerfile
    ports:
      - "4200:4200"
    volumes:
      - ..:/usr/src/app
      - /usr/src/app/node_modules
    command: ng serve --host 0.0.0.0
```

Sample Dockerfile
```
FROM node:alpine

WORKDIR /usr/src/app

COPY . /usr/src/app

RUN apk update && \
    apk upgrade && \
    apk add git

RUN npm install -g @angular/cli

RUN npm install

EXPOSE 4200

CMD ["ng", "serve", "--host", "0.0.0.0"]
```

Then click on Remote Explorer on the left in Visual Studio Code > + (plus symbol) > Open Folder in container... > Select the frontend
