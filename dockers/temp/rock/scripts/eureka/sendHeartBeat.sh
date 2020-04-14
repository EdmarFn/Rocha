#!/bin/bash
NOME_APLICACAO=$1
HOST_NAME=$2
echo $NOME_APLICACAO
echo $HOST_NAME
curl -X PUT http://rocksoft.hopto.org:8761/eureka/apps/$NOME_APLICACAO/$HOST_NAME