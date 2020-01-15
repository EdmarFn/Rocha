import { environment } from 'src/environments/environment';
import { Dns } from 'src/commons/commons-rocha/interceptor/mfIntegration/types/dns';
import { UtilsString } from 'src/commons/classes/uteis/UtilsString';
import { getPromiseIframeDns } from './get-utils';


const nomeAppsMicroFronts = [];
Object.keys(environment.microfronts).forEach(key => {
  nomeAppsMicroFronts.push(environment.microfronts[key].nome);
});

const nomeAppsMicroServices = [];
Object.keys(environment.microservices).forEach(key => {
  nomeAppsMicroServices.push(environment.microservices[key].nome);
});

const nomeApps = nomeAppsMicroFronts.concat(nomeAppsMicroServices);

export function getDns(): Dns {
  let retorno: Dns = null;
  if ((window as any) && (window as any).mfIntegration && (window as any).mfIntegration.getDns) {
    retorno = afterLoadDns((window as any).mfIntegration.getDns(nomeApps, environment.discoveryUrl));
  }
  // if (!retorno) {
  //   const dns: Dns = {
  //     rkMfCentralEstoque : '',
  //     rkMsCentralUsuarios: '',
  //     rkMfCentralVendas: '',
  //     rkZuulServer: ''
  //   };
  //   // setDns(dns);
  //   retorno = dns;
  // }
  return retorno;
}

function getDnsByTimeout(callback: (retorno: Dns) => void, timeout: number = 100) {
  let retorno: Dns = null;
  if ((window as any) && (window as any).mfIntegration && (window as any).mfIntegration.getDns) {
    retorno = afterLoadDns((window as any).mfIntegration.getDns(nomeApps, environment.discoveryUrl));
  }

  if (retorno) {
    callback(retorno);
  } else {
    setTimeout(() => {
      getDnsByTimeout(callback, timeout);
    }, timeout);
  }
}

export function getDnsWhenLoaded() {
  const promiseIframeDns = getPromiseIframeDns();
  let promiseRetorno = null;
  if (promiseIframeDns) {
    promiseRetorno = promiseIframeDns.then(resp => {
      return (window as any).mfIntegration._loadDns(nomeApps, environment.discoveryUrl);
    });
  } else {
    promiseRetorno = new Promise((resolve, reject) => {
      getDnsByTimeout((retorno: Dns) => {
        resolve(retorno);
      });


    });
  }

  return promiseRetorno;
}

function afterLoadDns(dns: Dns) {
  if (dns && dns.rkZuulServer) {
    nomeAppsMicroServices.forEach(nomeAppMicroService => {
      const nomeApp = UtilsString.toNamePropertyWithoutTrace(nomeAppMicroService);
      if (dns[nomeApp] !== dns.rkZuulServer) {
        dns[nomeApp] = dns.rkZuulServer + nomeAppMicroService.toLowerCase() + '/';
      }
    });
  }
  return dns;
}


