

import { environment } from 'src/environments/environment';

export interface Coordinator {
  inicializar: (enderecos: string[]) => Promise<any>;
  salvarNoStorageDosMicrofronts: (nomeVariavel: string, conteudo: any) => void;
}

const mfUrlCentralEstoque = environment.microfronts.prefixoUrl + environment.microfronts.centralEstoque.url + '/';
const mfUrlCentralVendas = environment.microfronts.prefixoUrl + environment.microfronts.centralVendas.url + '/';
const urlsMicroFronts = [mfUrlCentralEstoque, mfUrlCentralVendas];
let coordinator: Coordinator = null;
let promiseCoordinator: Promise<Coordinator> = null;
let statusCoordinator: 'carregando' | 'done' = null;
export function getCoordinator(): Promise<Coordinator> {
  if (!coordinator) {
    if (!(window as any).getCoordinator && !statusCoordinator) {

      const promise = new Promise<Coordinator>((resolve, reject) => {

        const urlsMicroFrontMfIntegration = [];
        urlsMicroFronts.forEach(urlMicroFront => {
          urlsMicroFrontMfIntegration.push(urlMicroFront + environment.mfIntegration.localStorage.url);
        });
        window.document.getElementById('iframeMfIntegracao').onload =
      () => (window as any).getCoordinator().inicializar(urlsMicroFrontMfIntegration).then(resp => {
        coordinator = (window as any).getCoordinator();
        resolve((window as any).getCoordinator());
        console.log('[INFO] MfIntegracao OK!');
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
      throw new Error('Coordinator ainda está sendo carregado');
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
