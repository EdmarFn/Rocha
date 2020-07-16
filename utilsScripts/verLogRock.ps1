$nomeLog = Read-Host -Prompt 'Qual é o log? Exemplo: rk-config-server, rk-eureka-server, rk-ms-central-estoque, rk-ms-central-usuarios, rk-ms-central-vendas, rk-zuul-server, nginx'
# plink.exe -ssh srvpje$Grau$Hostname -l tr301381 "tail -f tail -f /var/log/rock/$nomeLog.log"
plink.exe -ssh rocksoft.hopto.org -P 2222 -l root -pw ed020893 "tail -f tail -f /var/log/rock/$nomeLog.log"
pause