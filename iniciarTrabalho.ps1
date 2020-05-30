# INICIAR DOCKER
powershell "& 'C:/Program Files/Docker/Docker/Docker Desktop.exe'"

# AGUARDAR DOCKER SUBIR
./utilsScripts/dockerIsUp.ps1

# SUBIR CONTAINERS ROCK-APP
cd ./dockers/temp
./reconstruirEExecutarDocker.ps1
cd ../../

# AGUARDAR JENKINS SUBIR
./utilsScripts/jenkinsIsUp.ps1

# REQUISICAO TO JENKINS PARA reinstalarMsCommon
curl.exe -X POST 'rocksoft.hopto.org:8091/job/reinstalarMsCommon/build' --user root:ed020893

# AGUARDAR EUREKA SUBIR
./utilsScripts/eurekaIsUp.ps1

# INICIAR ZUUL LOCAL
Start-Process powershell.exe -ArgumentList "-file ./utilsScripts/subirJar.ps1", "./rk-zuul-server/target/rk-zuul-server-0.0.1-SNAPSHOT.jar"

# INICIAR NG SERVE DO FRONT CENTRAL ESTOQUE LOCAL
cd ./front/rk-mf-central-estoque
Start-Process powershell.exe -ArgumentList "-file ./../../utilsScripts/subirFront.ps1", 4201, /RK-MF-CENTRAL-ESTOQUE/

# SUBIR RK-MF-MASTER LOCAL
# cd ./../rk-mf-master
# Start-Process ng serve

# REQUISICAO TO JENKINS PARA SUBIR RK-MF-MASTER NO DOCKER
curl.exe -X POST 'rocksoft.hopto.org:8091/job/DEPLOY%20-%20all/buildWithParameters?PROJECT_NAME=RkMfMaster' --user root:ed020893

# REQUISICAO TO JENKINS PARA REGISTRAR RK-MF-CENTRAL-ESTOQUE FAKE NO EUREKA
curl.exe -X POST 'rocksoft.hopto.org:8091/job/EUREKA%20-%20register%20fake/buildWithParameters?PROJECT_NAME=RK-MF-CENTRAL-ESTOQUE&HOST_NAME=localhost&HOST_PORT=4201' --user root:ed020893

# ABRIR VSCODE NO FRONT DO CENTRAL ESTOQUE
code -n C:/Desenvolvimento/Projetos/Java/rocha/front/rk-mf-central-estoque

pause