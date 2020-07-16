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
NOME_FILE='renewOriginal'$NOME_APLICACAO
printf '#!/bin/bash\n'$PATH_SCRIPTS_ROCK'/eureka/agendarRenewPeriodico.sh '$NOME_APLICACAO' '${HOST_NAME} > /rock/scripts/eureka/$NOME_FILE.sh
chmod -R 7777 /rock/scripts/eureka/$NOME_FILE.sh
mkdir /etc/service/$NOME_FILE
cp /rock/scripts/eureka/$NOME_FILE.sh /etc/service/$NOME_FILE/run
echo "deploy front realizado"