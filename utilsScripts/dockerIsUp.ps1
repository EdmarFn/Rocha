$i = 1

do{
 
if(docker container ls -a){
	echo "docker up";
	break;
}
write-host "waiting docker loop number $i"
sleep 5
$i++ 
}
while ($true)