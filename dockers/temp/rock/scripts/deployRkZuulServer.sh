#!/bin/bash
NOME_APLICACAO="rk-zuul-server"
exec ${PATH_SCRIPTS_ROCK}/core/deployBackInfra.sh $NOME_APLICACAO -D -e "$@"