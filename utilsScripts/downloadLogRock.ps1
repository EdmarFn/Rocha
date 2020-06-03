while ($true) {
	$nomeLog = Read-Host -Prompt 'Qual é o log? Exemplo: rk-config-server, rk-eureka-server, rk-ms-central-estoque, rk-ms-central-usuarios, rk-ms-central-vendas, rk-zuul-server, nginx'
	$nomeLog = $nomeLog.Trim()
	$enderecoLocalFile = "C:/Users/edmar/AppData/Local/Temp/$nomeLog.log"
	$enderecoRemoteFile = "root@rocksoft.hopto.org:/var/log/rock/$nomeLog.log"
	$senha = "ed020893"
	pscp.exe -pw $senha $enderecoRemoteFile $enderecoLocalFile
	Start-Process notepad++ $enderecoLocalFile -Wait
}
pause