#!/bin/bash
NOME_APLICACAO="rk-eureka-server"
exec ${PATH_SCRIPTS_ROCK}/core/deployBackInfra.sh $NOME_APLICACAO -D -e "$@"