# TARONJSX-BACKEND
## B112 Front-End Development SoSe2025

## RUN BACKEND
**make sure you are in the backend directory; perhaps `cd backend`**
**make sure your ar in the vpn or in the local network of the HTW**

### LOCAL

1. `mvn clean install`
2. `mvn spring-boot:run`

### DOCKER

1. `docker build -t taronjsx-backend .` build image
2. `docker run --name taronjsxbc -p 6060:6060 taronjsx-backend` start container

#### DOCKER HELP
- `docker image list` list images
- `docker ps -a` list all container
- `docker stop <containerId or containerName>` stop running container
- `docker rm <containerId or containerName>` remove container
- `docker image remove <imageName` remove image
- `docker system prune -a` delete everthing in docker images container and cache use with care
