import { environment } from 'src/environments/environment';
import { Dns } from 'src/commons/commons-rocha/interceptor/mfIntegration/types/dns';
import { UtilsString } from 'src/commons/classes/uteis/UtilsString';
import { getPromiseIframeDns } from './get-utils';

export interface RegistryDns {
  app: string;
  homePageUrl: string;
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



export function getDns(): Dns {
  let retorno: Dns = null;
  if ((window as any) && (window as any).mfIntegration && (window as any).mfIntegration.getDns) {
    retorno = afterLoadDns((window as any).mfIntegration.getDns(nomeApps, environment.discoveryUrl));
  }
  if (!retorno) {
    const dns: Dns = {
      rkMfCentralEstoque : '',
      rkMsCentralUsuarios: '',
      rkMfCentralVendas: '',
      rkZuulServer: ''
    };
    // setDns(dns);
    retorno = dns;
  }
  return retorno;
}

export function getDnsWhenLoaded() {
  return getPromiseIframeDns().then(resp => {
    return (window as any).mfIntegration._loadDns(nomeApps, environment.discoveryUrl);
  });
}

// function setDns(dns: Dns) {
//   ((window as any).dns as Dns) = dns;
// }
function afterLoadDns(dns: Dns) {
  if (dns.rkZuulServer) {
    nomeAppsMicroServices.forEach(nomeAppMicroService => {
      const nomeApp = UtilsString.toNamePropertyWithoutTrace(nomeAppMicroService);
      if (dns[nomeApp] !== dns.rkZuulServer) {
        dns[nomeApp] = dns.rkZuulServer + nomeAppMicroService.toLowerCase() + '/';
      }
    });
  }
  return dns;
}

// export function loadDns() {

//   return loadDnsRegistries().then((registriesResp: Array<RegistryDns>) => {
//     const dns = {};
//     registriesResp.forEach(registry => {
//       if (registry.homePageUrl) {

//         dns[UtilsString.toNamePropertyWithoutTrace(registry.app)] = registry.homePageUrl + '/';
//       }
//     });
//     afterLoadDns(dns as Dns);
//     console.log('DNS: ' + dns);
//     setDns(dns as Dns);
//     return dns as Dns;
//   });
// }

// function loadDnsRegistries(): Promise<Array<RegistryDns>> {
//   if (!registries) {
//     if (!statusRegistries && (window as any).getRegistriesOfDns) {

//       const promise = new Promise<Array<RegistryDns>>((resolve, reject) => {

//         // const urlsMicroFrontMfIntegration = [];
//         // urlsMicroFronts.forEach(urlMicroFront => {
//         //   urlsMicroFrontMfIntegration.push(urlMicroFront + environment.mfIntegration.localStorage.url);
//         // });

//         if (!window.document.getElementById('iframeDns')) {
//           throw new Error('iframeDns não foi encontrado');
//         }
//         console.log('Iniciando load dns');
//           (window as any).getRegistriesOfDns(environment.discoveryUrl, nomeApps).then(registriesReturn => {
//           registries = registriesReturn;
//           // coordinator = (window as any).getCoordinator();
//           resolve(registries);
//           console.log('[INFO] MfDns OK!');
//         });
//       //   window.document.getElementById('iframeDns').onload =
//       // () => {

//       // };
//       });
//       promiseRegistries = promise;
//       statusRegistries = 'carregando';
//       return promiseRegistries;
//     } else if (statusRegistries === 'carregando') {
//       return promiseRegistries;
//     }
//     // } else if ((window as any).getCoordinator && statusCoordinator === 'carregando') {
//     //   return promiseCoordinator;
//     // }
//     else {
//       // throw new Error('Dns ainda está sendo carregado');

//       console.log('passou aqui: dns');
//       return new Promise((resolve, reject) => {
//         document.getElementById('iframeDns').onload = () => {
//           console.log('iframe dns carregado')
//           resolve('ok');
//         };
//       }).then(() => {
//         return loadDnsRegistries();
//       })
//       // return new Promise<Coordinator>((resolve, reject) => {
//       //   coordinator.inicializar(this.urlsMicroFronts).then(resp => {
//       //     coordinator = (window as any).getCoordinator();
//       //     resolve((window as any).getCoordinator());
//       //     console.log('[INFO] MfIntegracao OK!');
//       //   });
//       // });
//     }
//   } else {
//     return new Promise<Array<RegistryDns>>((resolve, reject) => {
//       resolve(registries);
//     });
//   }
// }
