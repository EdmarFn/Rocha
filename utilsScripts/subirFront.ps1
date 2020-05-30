$port = $args[0];
$href = $args[1];
do{
	write-host "subindo front"
	Start-Process -Wait -NoNewWindow ng -ArgumentList "serve --port $port --base-href $href & pause" 
}
while ($true)