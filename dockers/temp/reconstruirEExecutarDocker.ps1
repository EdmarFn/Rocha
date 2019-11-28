docker stop $(docker ps -aq)
docker container prune
docker build -f dockerfile -t teste . 
docker network create --driver bridge rock-network
docker run --name rock-postgres -e POSTGRES_PASSWORD=123456 -p 5439:5432 -d --network rock-network postgres
docker run --name rock-apps -p 80:80 -p 8761:8761 -p 8762:8762 -p 8763:8763 -p 8764:8764 -p 8765:8765 -p 8000:8000 -p 22:22 -p 8180:8180 -p 8766:8766 -it --network rock-network teste