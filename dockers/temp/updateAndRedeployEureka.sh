cd /rocha
# git fetch
# git reset --hard origin/master
mvn package -DskipTests -f ./rk-eureka-server
pgrep -f 'rk-eureka-server-0.0.1-SNAPSHOT.jar' | xargs kill -9 2>&1 >/dev/null
java -jar ./rk-eureka-server/target/rk-eureka-server-0.0.1-SNAPSHOT.jar