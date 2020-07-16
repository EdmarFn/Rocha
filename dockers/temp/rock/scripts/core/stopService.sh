#!/bin/bash
NOME_APLICACAO=$1
rm -r /etc/service/$NOME_APLICACAO/run
pgrep -f $NOME_APLICACAO| xargs kill -9