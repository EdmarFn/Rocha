# INICIAR ZUUL LOCAL
Start-Process powershell.exe -ArgumentList "-file ./utilsScripts/subirJar.ps1", "./rk-zuul-server/target/rk-zuul-server-0.0.1-SNAPSHOT.jar"

# INICIAR NG SERVE DO FRONT CENTRAL ESTOQUE LOCAL
cd ./front/rk-mf-central-estoque
Start-Process powershell.exe -ArgumentList "-file ./../../utilsScripts/subirFront.ps1", 4201, /RK-MF-CENTRAL-ESTOQUE/