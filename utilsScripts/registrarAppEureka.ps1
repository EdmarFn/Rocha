$NOME_APLICACAO=$args[0]
$HOST_NAME = $args[1]
$NGINX_PORT_EXTERNALLY = $args[2]
$IP_HOST_NAME = $args[1]
$postParams = '{
    "instance": {
        "hostName": "' + $HOST_NAME + '",
        "app": "' + $NOME_APLICACAO + '",
        "vipAddress": "com.automationrhapsody.eureka.app",
        "secureVipAddress": "com.automationrhapsody.eureka.app",
        "ipAddr": "$IP_HOST_NAME",
        "status": "UP",
        "port": {"$": "' + $NGINX_PORT_EXTERNALLY + '", "@enabled": "true"},
        "securePort": {"$": "8443", "@enabled": "false"},
        "healthCheckUrl": "http://' + $HOST_NAME + ':' + $NGINX_PORT_EXTERNALLY + '/healthcheck",
        "statusPageUrl": "http://' + $HOST_NAME + ':' + $NGINX_PORT_EXTERNALLY + '/status",
        "homePageUrl": "http://' + $HOST_NAME + ':' + $NGINX_PORT_EXTERNALLY + '/' + $NOME_APLICACAO + '",
        "dataCenterInfo": {
            "@class": "com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo", 
            "name": "MyOwn"
        }
    }
}';

Invoke-WebRequest -Method 'POST' -Body $postParams http://rocksoft.hopto.org:8761/eureka/apps/$NOME_APLICACAO/