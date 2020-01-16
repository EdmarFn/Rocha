

import { environment } from 'src/environments/environment';
import {getDns, getDnsWhenLoaded } from './get-dns';
// import { loadDns } from './get-dns';
import { Dns } from 'src/commons/commons-rocha/interceptor/mfIntegration/types/dns';
import { getPromiseIframeDns } from './get-utils';
export interface Coordinator {
  inicializar: (enderecos: string[]) => Promise<any>;
  salvarNoStorageDosMicrofronts: (nomeVariavel: string, conteudo: any) => void;
}
const nomeRegistryOfDns = 'mfIntegration-dns';

function getUrlsMicroFronts(): Promise<string[]> {

  const promiseRetorno = getDnsWhenLoaded().then((dns: Dns) => {
    const mfUrlCentralEstoque = dns.rkMfCentralEstoque + '/';
    const mfUrlCentralVendas = dns.rkMfCentralVendas + '/';
    const urlsMicroFronts = [mfUrlCentralEstoque, mfUrlCentralVendas];
    return urlsMicroFronts;
  });
  return promiseRetorno;
}

let coordinator: Coordinator = null;
let promiseCoordinator: Promise<Coordinator> = null;
let statusCoordinator: 'carregando' | 'done' = null;
export function getCoordinator(): Promise<Coordinator> {
  if (!coordinator) {
    if (!statusCoordinator && (window as any).getCoordinator && (window as any).getCoordinator()) {

      const promise = new Promise<Coordinator>((resolve, reject) => {

        getDnsWhenLoaded().then((dns: Dns) => {
          const urlsMicroFrontMfIntegration = [];
          Object.keys(dns).forEach((nameProperty) => {
            if (nameProperty.indexOf('rkMf') === 0) {
              urlsMicroFrontMfIntegration.push(dns[nameProperty] + 'mfIntegration/localStorage.html');
            }
          });
          urlsMicroFrontMfIntegration.forEach(urlMicroFront => {
            urlsMicroFrontMfIntegration.push(urlMicroFront + environment.mfIntegration.localStorage.url);
          });

          if (!window.document.getElementById('iframeMfIntegracao')) {
            throw new Error('iframeMfIntegracao não pode ser encontrado');
          }

          (window as any).getCoordinator().inicializar(urlsMicroFrontMfIntegration).then(resp => {
            coordinator = (window as any).getCoordinator();
            resolve((window as any).getCoordinator());
            console.log('[INFO] MfIntegracao OK!');
            salvarDnsNoStorage(coordinator, dns);
          });
        });
      });
      promiseCoordinator = promise;
      statusCoordinator = 'carregando';
      return promiseCoordinator;
    } else if (statusCoordinator === 'carregando') {
      return promiseCoordinator;
    }
    // } else if ((window as any).getCoordinator && statusCoordinator === 'carregando') {
    //   return promiseCoordinator;
    // }
    else {
      return new Promise((resolve, reject) => {
        document.getElementById('iframeMfIntegracao').onload = () => {
          resolve("ok");
        };
      }).then(() => {
        return getCoordinator();
      });
      // throw new Error('Coordinator ainda está sendo carregado');
      // return new Promise<Coordinator>((resolve, reject) => {
      //   coordinator.inicializar(this.urlsMicroFronts).then(resp => {
      //     coordinator = (window as any).getCoordinator();
      //     resolve((window as any).getCoordinator());
      //     console.log('[INFO] MfIntegracao OK!');
      //   });
      // });
    }
  } else {
    return new Promise<Coordinator>((resolve, reject) => {
      resolve(coordinator);
    });
  }
}
function salvarDnsNoStorage(coordinatorInner: any, dns: Dns) {
  window.localStorage.setItem(nomeRegistryOfDns, JSON.stringify(dns));
  coordinatorInner.salvarNoStorageDosMicrofronts(nomeRegistryOfDns, dns);
}

