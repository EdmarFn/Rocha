#!/bin/ash
# exec updateAndRedeploy.sh
source /etc/profile
# generate host keys if not present
ssh-keygen -A

# Inicializar bancos

mkdir ${PATH_LOG_ROCK}

${PATH_SCRIPTS_ROCK}/core/updateRepository.sh
# do not detach (-D), log to stderr (-e), passthrough other arguments

${PATH_SCRIPTS_ROCK}/core/buildInstallBack.sh rk-ms-common

# boot
${PATH_SCRIPTS_ROCK}/core/boot.sh &
# # # fronts
${PATH_SCRIPTS_ROCK}/core/restartNginx.sh &


exec /usr/sbin/sshd -D -e "$@"