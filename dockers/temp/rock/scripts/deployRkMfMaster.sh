#!/bin/bash
NOME_APLICACAO="rk-mf-master"
exec ${PATH_SCRIPTS_ROCK}/core/deployFront.sh $NOME_APLICACAO -D -e "$@"