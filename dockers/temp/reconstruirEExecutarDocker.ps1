# remover containers antigos
docker stop rock-postgres
docker rm rock-postgres
docker stop rock-apps
docker rm rock-apps


# remover network
docker network rm rock-network

# desconectar do container
# docker network disconnect rock-network rock-jenkins
docker network create --driver bridge rock-network

cd ./postgres
docker build -f dockerfile --build-arg HOST_NAME_ARG=rocksoft.hopto.org -t rock-postgres . 
docker run --name rock-postgres -e POSTGRES_PASSWORD=123456 -p 5439:5432 -p 5432:5432 -d --network rock-network rock-postgres
# docker start rock-postgres
cd ..

docker build -f dockerfile -t rock-apps . 
#docker run --name rock-apps -it -d -p 8081:80 -p 8761:8761 -p 8762:8762 -p 8763:8763 -p 8764:8764 -p 8765:8765 -p 8766:8766 -p 8000:8000 -p 22:22 -p 8180:8180 -p 9762:9762 -p 9763:9763 -p 9764:9764 -p 9765:9765 -p 9766:9766 --network rock-network rock-apps

#semCentralMercadoLivre
docker run --name rock-apps -it -d -p 8081:80 -p 8761:8761 -p 8762:8762 -p 8763:8763 -p 8764:8764 -p 8766:8766 -p 8000:8000 -p 22:22 -p 9762:9762 -p 9763:9763 -p 9764:9764 -p 9765:9765 -p 9766:9766 --network rock-network rock-apps


#semCentralMercadoLivreEZullAbaixoECentralVendasECentralEstoque
# docker run --name rock-apps -it -d -p 8081:80 -p 8761:8761 -p 8763:8763 -p 8766:8766 -p 8000:8000 -p 22:22 -p 9762:9762 -p 9763:9763 -p 9764:9764 -p 9765:9765 -p 9766:9766 --network rock-network rock-apps

docker stop rock-jenkins
docker rm rock-jenkins
docker run --name rock-jenkins -d -it -p 8091:8080 -p 50001:50000 --env-file ./jenkins/env_variables.txt --network rock-network -v C:\Desenvolvimento\Projetos\Java\rocha\dockers\temp\files_jenkins:/var/jenkins_home jenkins/jenkins:2.205

echo "subiu dockers do rock"