#!/bin/bash
NOME_APLICACAO=$1
PATH_SCRIPTS_ROCK=${PATH_SCRIPTS_ROCK}
mkdir -p /etc/service/$NOME_APLICACAO/
cp $PATH_SCRIPTS_ROCK/scripts/deploy-$NOME_APLICACAO.sh /etc/service/$NOME_APLICACAO/run