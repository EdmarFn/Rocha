

import { environment } from 'src/environments/environment';
import {getDns, getDnsWhenLoaded } from './get-dns';
// import { loadDns } from './get-dns';
import { Dns } from 'src/commons/commons-rocha/interceptor/mfIntegration/types/dns';
import { getPromiseIframeDns } from './get-utils';
export interface Coordinator {
  inicializar: (enderecos: string[]) => Promise<any>;
  salvarNoStorageDosMicrofronts: (nomeVariavel: string, conteudo: any) => void;
}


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
    if (!statusCoordinator && (window as any).getCoordinator()) {

      const promise = new Promise<Coordinator>((resolve, reject) => {

        const urlsMicroFrontMfIntegration = [];
        getUrlsMicroFronts().then((urlsMicroFront: string[]) => {
          urlsMicroFront.forEach(urlMicroFront => {
            urlsMicroFrontMfIntegration.push(urlMicroFront + environment.mfIntegration.localStorage.url);
          });

          if (!window.document.getElementById('iframeMfIntegracao')) {
            throw new Error('iframeMfIntegracao não pode ser encontrado');
          }

          (window as any).getCoordinator().inicializar(urlsMicroFrontMfIntegration).then(resp => {
            coordinator = (window as any).getCoordinator();
            resolve((window as any).getCoordinator());
            console.log('[INFO] MfIntegracao OK!');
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
      console.log("passou aqui");
      return new Promise((resolve, reject) => {
        document.getElementById('iframeMfIntegracao').onload = () => {
          resolve("ok");
        };
      }).then(() => {
        return getCoordinator();
      })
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
