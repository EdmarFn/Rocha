#!/bin/bash
NOME_APLICACAO=$1
IP_HOST_NAME=$(host ${HOST_NAME} | grep "${HOST_NAME} has" | awk '{print $4}')
[ -z "$IP_HOST_NAME" ] && IP_HOST_NAME=${HOST_NAME}

curl -X POST \
  http://${HOST_NAME}:8761/eureka/apps/$NOME_APLICACAO \
  -H 'Accept: */*' \
  -H 'Accept-Encoding: gzip, deflate' \
  -H 'Content-Type: application/json' \
  -H 'User-Agent: PostmanRuntime/7.19.0' \
  -d '{
    "instance": {
        "hostName": "'${HOST_NAME}'",
        "app": "'$NOME_APLICACAO'",
        "vipAddress": "com.automationrhapsody.eureka.app",
        "secureVipAddress": "com.automationrhapsody.eureka.app",
        "ipAddr": "'$IP_HOST_NAME'",
        "status": "UP",
        "port": {"$": "'${NGINX_PORT_EXTERNALLY}'", "@enabled": "true"},
        "securePort": {"$": "8443", "@enabled": "false"},
        "healthCheckUrl": "http://'${HOST_NAME}':'${NGINX_PORT_EXTERNALLY}'/healthcheck",
        "statusPageUrl": "http://'${HOST_NAME}':'${NGINX_PORT_EXTERNALLY}'/status",
        "homePageUrl": "http://'${HOST_NAME}':'${NGINX_PORT_EXTERNALLY}'/'$NOME_APLICACAO'",
        "dataCenterInfo": {
            "@class": "com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo", 
            "name": "MyOwn"
        }
    }
}'