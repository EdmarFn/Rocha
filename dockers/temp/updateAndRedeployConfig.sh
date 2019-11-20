cd /rocha
# git fetch
# git reset --hard origin/master
mvn package -DskipTests -f ./rk-config-server
pgrep -f 'rk-config-server-0.0.1-SNAPSHOT.jar' | xargs kill -9 2>&1 >/dev/null
java -jar ./rk-config-server/target/rk-config-server-0.0.1-SNAPSHOT.jar