$i = 1

do{
	$responseStatusCode = curl.exe -X GET -s -w "%{http_code}" -o /dev/null http://rocksoft.hopto.org:8761
if($responseStatusCode -eq 200){
	echo "eureka up";
	break;
}
write-host "waiting eureka loop number $i"
sleep 5
$i++ 
}
while ($true)