NOME_APLICACAO=$1
PATH_ROCK=${PATH_ROCK:-/rocha}

#criar arquivo se ele não existir
# touch /var/log/rock/$NOME_APLICACAO.log

cd $PATH_ROCK
# git fetch
# git reset --hard origin/master
# mvn package -DskipTests -f ./$NOME_APLICACAO > /var/log/rock/config.log
mvn clean install -DskipTests -f ./$NOME_APLICACAO