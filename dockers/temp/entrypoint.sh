#!/bin/ash
# exec updateAndRedeploy.sh

# generate host keys if not present
ssh-keygen -A
mkdir /var/log/rock
touch /var/log/rock/logEureka.log
touch /var/log/rock/logZuul.log
touch /var/log/rock/logConfig.log
./updateRepository.sh
# do not detach (-D), log to stderr (-e), passthrough other arguments
./updateAndRedeployEureka.sh > /var/log/rock/logEureka.log & ./updateAndRedeployZuulServer.sh > /var/log/rock/logZuul.log & ./updateAndRedeployConfig.sh > /var/log/rock/logConfig.log & exec /usr/sbin/sshd -D -e "$@"