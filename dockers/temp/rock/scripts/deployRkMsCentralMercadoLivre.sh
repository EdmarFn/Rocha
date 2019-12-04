#!/bin/bash
NOME_APLICACAO="rk-ms-central-mercadolivre"
exec ${PATH_SCRIPTS_ROCK}/core/deployBack.sh $NOME_APLICACAO -D -e "$@"