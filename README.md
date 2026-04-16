DevOps Project - FoodLog App

-Descripción del proyecto

FoodLog es una aplicación web full stack que permite a los usuarios registrar y gestionar productos alimenticios. La aplicación cuenta con un frontend interactivo y un backend con API REST que permite operaciones CRUD (crear, leer, actualizar y eliminar productos).

El proyecto fue desplegado en la nube utilizando AWS EC2, contenedores Docker y un pipeline CI/CD automatizado con GitHub Actions.


-Arquitectura

La arquitectura del proyecto está basada en una estructura de 3 capas:

* Frontend: Aplicación web desarrollada con Vite/React
* Backend: API REST desarrollada con Node.js y Express
* Base de datos: MongoDB

Todos los servicios están contenerizados con Docker y orquestados con Docker Compose.

Flujo:

Usuario → Frontend (5173) → Backend API (3000) → MongoDB (27017)

El despliegue se realiza en una instancia EC2 en AWS.


-Tecnologías utilizadas

* Frontend: React + Vite
* Backend: Node.js + Express
* Base de datos: MongoDB
* Contenedores: Docker
* Orquestación: Docker Compose
* Cloud: AWS EC2
* Infraestructura como código: CloudFormation
* CI/CD: GitHub Actions
* Control de versiones: Git


-Instrucciones de ejecución local

1. Clonar el repositorio

```bash
git clone https://github.com/rickylllll232/devops-project.git
cd devops-project
```

-2. Ejecutar con Docker

```bash
docker-compose up -d --build
```

3. Acceder a la aplicación

* Frontend: [http://localhost:5173](http://localhost:5173)
* Backend: [http://localhost:3000](http://localhost:3000)


-Instrucciones de despliegue en EC2

1. Conectarse a la instancia

```bash
ssh -i tu-clave.pem ec2-user@<IP_PUBLICA>
```

2. Clonar el repositorio

```bash
git clone https://github.com/rickylllll232/devops-project.git
cd devops-project
```

3. Ejecutar la aplicación

```bash
docker compose up -d --build
```

4. Acceder a la aplicación

* Frontend: http://<IP_PUBLICA>:5173
* Backend: http://<IP_PUBLICA>:3000

-CI/CD

Se implementó un pipeline de integración y despliegue continuo con GitHub Actions.

Cada vez que se realiza un `git push` a la rama `main`, el pipeline:

1. Se conecta automáticamente a la instancia EC2 vía SSH
2. Actualiza el código con `git pull`
3. Reconstruye los contenedores
4. Reinicia la aplicación

-Puertos utilizados

| Servicio | Puerto |
| -------- | ------ |
| Frontend | 5173   |
| Backend  | 3000   |
| MongoDB  | 27017  |


-Estado del proyecto

* Aplicación desplegada en AWS
* Contenedores funcionando con Docker
* Pipeline CI/CD automatizado
* Acceso público mediante IP

-Autor
Ricardo Vallebueno
