$porta = Read-Host -Prompt 'Digite nome da porta'
$linhaPid = netstat -ano|findstr "0.0.0.0:$porta"
$arrayTexto =$linhaPid.Split(" ")
$pidTemp = $arrayTexto[$arrayTexto.length - 1]
taskkill /pid $pidTemp /f