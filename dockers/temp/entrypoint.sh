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

# ${PATH_SCRIPTS_ROCK}/db/deployDB.sh

# #infra backs
# ${PATH_SCRIPTS_ROCK}/deployRkZuulServer.sh &

# # #backs
# ${PATH_SCRIPTS_ROCK}/deployRkMsCentralUsuarios.sh &
# # ${PATH_SCRIPTS_ROCK}/deployRkMsCentralEstoque.sh &
# # ${PATH_SCRIPTS_ROCK}/deployRkMsCentralMercadoLivre.sh &

# boot
${PATH_SCRIPTS_ROCK}/core/boot.sh &
# # # fronts
${PATH_SCRIPTS_ROCK}/core/restartNginx.sh &
# ${PATH_SCRIPTS_ROCK}/deployRkMfCentralEstoque.sh &
# ${PATH_SCRIPTS_ROCK}/deployRkMfMaster.sh &
# sv down RkZuulServer &
# sv down RkZuulServer &
# sv down RkMsCentralUsuarios &
# sv down RkMsCentralMercadoLivre &
# sv down RkMsCentralMercadoLivre &


exec /usr/sbin/sshd -D -e "$@"