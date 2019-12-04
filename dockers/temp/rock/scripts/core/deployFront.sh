#!/bin/bash
NOME_APLICACAO=$1
PATH_ROCK=${PATH_ROCK:-/rocha}
PATH_SCRIPTS_ROCK=${PATH_SCRIPTS_ROCK}
# $1 nomeDaPastaDaAplicacaoFront
#criar arquivo se ele não existir
# touch /var/log/rock/rkMfCentralEstoque.log
cd $PATH_ROCK/front/$NOME_APLICACAO
echo n | npm install --silent
ng build --base-href=/$NOME_APLICACAO/
rm -R /www/$NOME_APLICACAO/
mv ./dist/$NOME_APLICACAO /www/$NOME_APLICACAO
$PATH_SCRIPTS_ROCK/eureka/registrarAplicacao.sh $NOME_APLICACAO