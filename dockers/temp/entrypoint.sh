#!/bin/ash
# exec updateAndRedeploy.sh

# generate host keys if not present
ssh-keygen -A

# do not detach (-D), log to stderr (-e), passthrough other arguments
./updateAndRedeployEureka.sh & exec /usr/sbin/sshd -D -e "$@"