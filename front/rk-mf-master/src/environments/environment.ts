// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  discoveryUrl: 'http://rocksoft.hopto.org:8761/eureka/apps',
  microservices: {
    rkMsCentralUsuarios: {
      nome: 'RK-MS-CENTRAL-USUARIOS'
    },
    rkMsCentralVendas: {
      nome: 'RK-MS-CENTRAL-VENDAS'
    },
    rkMsCentralEstoque: {
      nome: 'RK-MS-CENTRAL-ESTOQUE'
    },
    rkMsCentralMercadolivre: {
      nome: 'RK-MS-CENTRAL-MERCADOLIVRE'
    },
    rkZuulServer: {
      nome: 'RK-ZUUL-SERVER'
    }

    // prefixoUrl: 'http://dipsi49-trf1.trf1.gov.br:8180',
    // centralEstoque: {
    //   url: 'rk-ms-central-estoque'
    // },
    // centralUsuarios: {
    //   url: 'rk-ms-central-usuarios'
    // }

  },
  mfIntegration : {
    dns: {url: '/mfIntegration/dns.html'},
    coordinator: {url: '/mfIntegration/coordinator.html'},
    localStorage: {url: '/mfIntegration/localStorage.html'}
  },
  microfronts: {
    // prefixoUrl: '',
    rkMfCentralEstoque: {
      nome: 'RK-MF-CENTRAL-ESTOQUE'
    },
    rkMfCentralVendas: {
      nome: 'RK-MF-CENTRAL-VENDAS'
    },
    // rkMfCentralEstoque: {
    //   nome: 'RK-MF-CENTRAL-ESTOQUE'
    // },
  }
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
