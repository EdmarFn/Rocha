$pathJar = $args[0];
do{
	write-host "subindo $pathJar"
	Start-Process -Wait -NoNewWindow java "-jar $pathJar"
}
while ($true)
pause