#!/bin/bash
NOME_APLICACAO="rk-ms-central-usuarios"
exec ${PATH_SCRIPTS_ROCK}/core/deployBack.sh $NOME_APLICACAO -D -e "$@"