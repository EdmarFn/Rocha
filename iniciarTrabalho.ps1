cd ./rk-zuul-server
# mvn clean package -DskipTests
cd ..
# .\utilsScripts\desregistrarAppEureka.ps1 RK-ZUUL-SERVER
Start-Process -NoNewWindow java '-jar ./rk-zuul-server/target/rk-zuul-server-0.0.1-SNAPSHOT.jar'
cd ./front/rk-mf-central-estoque
Start-Process -NoNewWindow ng 'serve --port 4201 --base-href /RK-MF-CENTRAL-ESTOQUE/'

#subir rk-mf-master local
# cd ./../rk-mf-master
# Start-Process -NoNewWindow ng serve

#subir rk-mf-master no docker
curl.exe -X POST 'rocksoft.hopto.org:8091/job/DEPLOY%20-%20all/buildWithParameters?PROJECT_NAME=RkMfMaster' --user root:ed020893

#registrar rk-mf-central-estoque fake no eureka
curl.exe -X POST 'rocksoft.hopto.org:8091/job/EUREKA%20-%20register%20fake/buildWithParameters?PROJECT_NAME=RK-MF-CENTRAL-ESTOQUE&HOST_NAME=127.0.0.1&HOST_PORT=4201' --user root:ed020893

code -n C:/Desenvolvimento/Projetos/Java/rocha/front/rk-mf-central-estoque

pause