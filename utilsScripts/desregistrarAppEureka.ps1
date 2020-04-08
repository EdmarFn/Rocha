$NOME_APLICACAO=$args[0]

function unregisterInstance {
	$instance = $args[0];
	$instanceId = $instance.instanceId;
	if($instanceId) {
		Invoke-WebRequest -Method 'DELETE' http://rocksoft.hopto.org:8761/eureka/apps/$NOME_APLICACAO/$instanceId
		echo 'request to delete sended by instanceid'$instanceId;
		echo 'adress: http://rocksoft.hopto.org:8761/eureka/apps/'$NOME_APLICACAO'/'$instanceId;
	} else {
		$instanceId = $instance.hostName;
		Invoke-WebRequest -Method 'DELETE' http://rocksoft.hopto.org:8761/eureka/apps/$NOME_APLICACAO/$instanceId
		echo 'request to delete sended by hostName'$instanceId;
		echo 'adress: http://rocksoft.hopto.org:8761/eureka/apps/'$NOME_APLICACAO'/'$instanceId;
	}

}

[xml]$doc = (Invoke-WebRequest http://rocksoft.hopto.org:8761/eureka/apps/$NOME_APLICACAO | Select-Object -Property Content).Content

$tamanhoArray = $doc.application.instance.length;
if(!$tamanhoArray) {
	echo 'delecao sem for';
	unregisterInstance $doc.application.instance
} else {
	For ($i=0; $i -le $tamanhoArray; $i++) {
		echo 'delecao por for. Passou'$i;
		unregisterInstance $doc.application.instance[$i];
	}
}

