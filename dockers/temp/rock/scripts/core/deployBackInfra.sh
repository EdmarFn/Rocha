NOME_APLICACAO=$1
PATH_ROCK=${PATH_ROCK:-/rocha}
PORT_DEBUG=$2

#criar arquivo se ele não existir
touch /var/log/rock/$NOME_APLICACAO.log

cd $PATH_ROCK
# git fetch
# git reset --hard origin/master
# mvn package -DskipTests -f ./$NOME_APLICACAO > /var/log/rock/config.log
pgrep -f '$NOME_APLICACAO' | xargs kill -9 | true > /var/log/rock/$NOME_APLICACAO.log
mvn package -DskipTests -f ./$NOME_APLICACAO > /var/log/rock/$NOME_APLICACAO.log

if [ -z "$PORT_DEBUG" ]
then
	echo "Starting deploy with debug in port: $PORT_DEBUG"
	mvn spring-boot:run
else
	echo "Starting deploy without debug"
	java -jar ./$NOME_APLICACAO/target/$NOME_APLICACAO-0.0.1-SNAPSHOT.jar > /var/log/rock/$NOME_APLICACAO.log & tail -f /var/log/rock/$NOME_APLICACAO.log
fi

