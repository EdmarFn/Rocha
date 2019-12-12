

import { environment } from 'src/environments/environment';

export interface RegistryDns {
  app: string;
  homePageurl: string;
}

const nomeAppsMicroFronts = [];
Object.keys(environment.microfronts).forEach(key => {
  nomeAppsMicroFronts.push(environment.microfronts[key].nome);
});

const nomeAppsMicroServices = [];
Object.keys(environment.microservices).forEach(key => {
  nomeAppsMicroServices.push(environment.microservices[key].nome);
});

const nomeApps = nomeAppsMicroFronts.concat(nomeAppsMicroServices);

// const mfUrlCentralEstoque = environment.microfronts.prefixoUrl + environment.microfronts.centralEstoque.url + '/';
// const mfUrlCentralVendas = environment.microfronts.prefixoUrl + environment.microfronts.centralVendas.url + '/';
// const urlsMicroFronts = [mfUrlCentralEstoque, mfUrlCentralVendas];
let registries: Array<RegistryDns> = null;
let promiseRegistries: Promise<Array<RegistryDns>> = null;
let statusRegistries: 'carregando' | 'done' = null;
export function getDnsRegistries(): Promise<Array<RegistryDns>> {
  if (!registries) {
    if (!(window as any).getRegistriesOfDns && !statusRegistries) {

      const promise = new Promise<Array<RegistryDns>>((resolve, reject) => {

        // const urlsMicroFrontMfIntegration = [];
        // urlsMicroFronts.forEach(urlMicroFront => {
        //   urlsMicroFrontMfIntegration.push(urlMicroFront + environment.mfIntegration.localStorage.url);
        // });

        window.document.getElementById('iframeDns').onload =
      () => (window as any).getRegistriesOfDns(environment.discoveryUrl, nomeApps).then(registriesReturn => {
        registries = registriesReturn;
        // coordinator = (window as any).getCoordinator();
        resolve(registries);
        console.log('[INFO] MfDns OK!');
      });
      });
      promiseRegistries = promise;
      statusRegistries = 'carregando';
      return promiseRegistries;
    } else if (statusRegistries === 'carregando') {
      return promiseRegistries;
    }
    // } else if ((window as any).getCoordinator && statusCoordinator === 'carregando') {
    //   return promiseCoordinator;
    // }
    else {
      throw new Error('Dns ainda está sendo carregado');
      // return new Promise<Coordinator>((resolve, reject) => {
      //   coordinator.inicializar(this.urlsMicroFronts).then(resp => {
      //     coordinator = (window as any).getCoordinator();
      //     resolve((window as any).getCoordinator());
      //     console.log('[INFO] MfIntegracao OK!');
      //   });
      // });
    }
  } else {
    return new Promise<Array<RegistryDns>>((resolve, reject) => {
      resolve(registries);
    });
  }
}
