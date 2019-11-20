cd /rocha
# git fetch
# git reset --hard origin/master
mvn package -DskipTests -f ./rk-zuul-server
pgrep -f 'rk-zuul-server-0.0.1-SNAPSHOT.jar' | xargs kill -9 2>&1 >/dev/null
java -jar ./rk-zuul-server/target/rk-zuul-server-0.0.1-SNAPSHOT.jar