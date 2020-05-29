$i = 1

do{
	$responseStatusCode = curl.exe -X GET -s -w "%{http_code}" -o /dev/null http://rocksoft.hopto.org:8091/ --user root:ed020893
if($responseStatusCode -eq 200){
	echo "jenkins up";
	break;
}
write-host "waiting jenkins loop number $i"
sleep 5
$i++ 
}
while ($true)