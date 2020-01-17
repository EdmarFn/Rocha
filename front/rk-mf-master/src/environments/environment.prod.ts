export const environment = {
  production: false,
  discoveryUrl: 'http://rocksoft.hopto.org:8761/eureka/apps',
  microservices: {
    rkMsCentralUsuarios: {
      nome: 'RK-MS-CENTRAL-USUARIOS'
    },
    rkMsCentralEstoque: {
      nome: 'RK-MS-CENTRAL-ESTOQUE'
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
