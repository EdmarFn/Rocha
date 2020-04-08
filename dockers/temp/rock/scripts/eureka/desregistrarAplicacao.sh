#!/bin/bash
NOME_APLICACAO=$1
INSTANCE_ID=$2
#IP_HOST_NAME=$(host ${HOST_NAME} | grep "${HOST_NAME} has" | awk '{print $4}')


curl -X DELETE \
  http://rocksoft.hopto.org:8761/eureka/apps/$NOME_APLICACAO/$INSTANCE_ID \
  -H 'Accept: */*' \
  -H 'Accept-Encoding: gzip, deflate' \
  -H 'Cache-Control: no-cache' \
  -H 'Connection: keep-alive' \
  -H 'Content-Length: 0' \
  -H 'Host: rocksoft.hopto.org:8761' \
  -H 'User-Agent: PostmanRuntime/7.20.1' \
  -H 'cache-control: no-cache'