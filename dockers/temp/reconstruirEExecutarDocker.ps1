docker stop $(docker ps -aq)
docker container prune
docker build -f dockerfile -t teste . 
docker network create --driver bridge rock-network
docker run --name rock-postgres -e POSTGRES_PASSWORD=123456 -p 5439:5432 -d --network rock-network postgres
docker run --name rock-apps -p 80:80 -p 8761:8761 -p 22:22 -p 8180:8180 -it --network rock-network teste