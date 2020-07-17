#!/bin/bash
NOME_APLICACAO="rk-ms-central-mercadolivre"
FLAG_DEBUG="true"
exec ${PATH_SCRIPTS_ROCK}/core/deployBack.sh $NOME_APLICACAO $FLAG_DEBUG -D -e "$@"