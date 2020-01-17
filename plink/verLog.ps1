Function verLog
{
Param($nomeApp)
./plink.exe -no-antispoof -ssh rocksoft.hopto.org -l root -pw ed020893 "tail -f /var/log/rock/$nomeApp.log"
}

echo "Qual gostaria de ver?"
# do {
    do {
        write-host ""
        write-host "A - rk-config-server"
        write-host "B - rk-eureka-server"
        write-host "C - rk-zuul-server"
        write-host "D - rk-ms-central-usuarios"
        write-host "E - rk-ms-central-estoque"
        write-host ""
        write-host "X - Exit"
        write-host ""
        write-host -nonewline "Type your choice and press Enter: "
        
        $choice = read-host
        
        write-host ""
        
        $ok = $choice -match '^[abcdex]+$'
        
        if ( -not $ok) { write-host "Invalid selection" }
    } until ( $ok )
    
    switch -Regex ( $choice ) {
        "A"
        {
            verLog -nomeApp rk-config-server
        }
        
        "B"
        {
            verLog -nomeApp rk-eureka-server
        }

        "C"
        {
            verLog -nomeApp rk-zuul-server
        }

        "D"
        {
            verLog -nomeApp rk-ms-central-usuarios
        }
		
		"E"
        {
            verLog -nomeApp rk-ms-central-estoque
        }
    }
# } until ( $choice -match "X" )