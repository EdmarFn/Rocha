#!/bin/bash
NOME_APLICACAO="rk-mf-central-estoque"
exec ${PATH_SCRIPTS_ROCK}/core/deployFront.sh $NOME_APLICACAO -D -e "$@"