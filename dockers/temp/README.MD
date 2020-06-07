# CRIAR REDE

docker network create
CRIA A REDE

docker network create --driver bridge minha-rede
Driver da rede é modo bridge
Minha-rede é nome da rede

docker run -it --name meu-container-de-ubuntu --network minha-rede ubuntu
Atrela o container criado a rede: minha-rede




docker stop $(docker ps -aq)
docker container prune
docker build -f dockerfile -t magmatecnologia/svs-teste . 
docker run -p 8080:8080 -p 9990:9990 -p 22:22 -it magmatecnologia/svs-teste


# PARA ALTERAR ENDEREÇOS OU PORTAS
	-ALÉM ARQUIVOS: reconstruirEExecutarDocker, dockerfile ./root/.bash_profile