param([Int32]$port='2225',[string]$hostname='172.16.61.52',[string]$user='root',[string]$password='root',[string]$path_command='comandoTailLogImagensDockerPjeHml.txt')
echo '---iniciando---'
plink.exe -ssh $hostname -l $user -pw $password -P $port -m $path_command