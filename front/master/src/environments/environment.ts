// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  discoveryUrl: 'localhost:8761/eureka/apps/',
  microservices: {
    prefixoUrl: 'http://dipsi49-trf1.trf1.gov.br:8180',
    centralEstoque: {
      url: 'rk-ms-central-estoque'
    },
    centralUsuarios: {
      url: 'rk-ms-central-usuarios'
    }

  },
  mfIntegration : {
    coordinator: {url: '/mfIntegration/coordinator.html'},
    localStorage: {url: '/mfIntegration/localStorage.html'}
  },
  microfronts: {
    prefixoUrl: '',
    centralEstoque: {
      url: 'http://localhost:4203'
    },
    centralVendas: {
      url: 'http://localhost:4201'
    }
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
