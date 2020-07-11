import {AnuncioProduto} from  'src/app/services-and-entities/entities/anuncio-produto';

import {AtributoAnuncioProdutoML} from  'src/app/services-and-entities/entities/atributo-anuncio-produto-ml';

import {AtributoProduto} from  'src/app/services-and-entities/entities/atributo-produto';

import {CalculoEVariavelOperacaoID} from  'src/app/services-and-entities/entities/calculo-e-variavel-e-operacao-id';

import {CalculoEVariavelEOperacao} from  'src/app/services-and-entities/entities/calculo-e-variavel-e-operacao';

import {Calculo} from  'src/app/services-and-entities/entities/calculo';

import {CategoriaProduto} from  'src/app/services-and-entities/entities/categoria-produto';

import {ConfiguracaoMultiplicadorAnuncioProduto} from  'src/app/services-and-entities/entities/configuracao-multiplicador-anuncio-produto';

import {EntradaProdutoID} from  'src/app/services-and-entities/entities/entrada-produto-id';

import {EntradaProduto} from  'src/app/services-and-entities/entities/entrada-produto';

import {Entrada} from  'src/app/services-and-entities/entities/entrada';

import {Fabricante} from  'src/app/services-and-entities/entities/fabricante';

import {OpcoesEnvioAnuncioProdutoML} from  'src/app/services-and-entities/entities/opcoes-envio-anuncio-produto-ml';

import {PalavrasChavePesquisaPrecoMercado} from  'src/app/services-and-entities/entities/palavras-chave-pesquisa-preco-mercado';

import {Produto} from  'src/app/services-and-entities/entities/produto';

import {RelacaoCategoriaProdutoCategoriaMl} from  'src/app/services-and-entities/entities/relacao-categoria-produto-categoria-ml';

import {VariavelEOperacao} from  'src/app/services-and-entities/entities/variavel-e-operacao';

export class Metadata {
static Classes = {AnuncioProduto: {
name: 'AnuncioProduto', 
relativePath: '\\src\\app\\services-and-entities\\entities\\anuncio-produto.ts', 
newInstance: () => new AnuncioProduto(), 
fields: {
idRK: {
name: 'idRK', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}]
}, 
id: {
name: 'id', 
type: 'number', 
decorators: [{name: 'DisabledToEdit', declaration: '@DisabledToEdit()', arguments: []}]
}, 
title: {
name: 'title', 
type: 'string', 
decorators: [{name: 'DefaultValue', declaration: '@DefaultValue({uriToGet: \'${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/title\'})', arguments: [{uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/title'}]}]
}, 
idProduto: {
name: 'idProduto', 
type: 'string', 
decorators: [{name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralEstoqueWhenLoaded()}produtos/ativos\', nameOfPropertyValue: \'id\', nameOfPropertyLabel: \'codigoENome\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralEstoqueWhenLoaded()}produtos/ativos', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'codigoENome'}]}]
}, 
idEntradaProduto: {
name: 'idEntradaProduto', 
type: 'string', 
decorators: [{name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralEstoqueWhenLoaded()}entradasProdutos/?idProduto=${#this.idProduto}\', nameOfPropertyValue: \'id\', nameOfPropertyLabel: \'nomeEntrada\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralEstoqueWhenLoaded()}entradasProdutos/?idProduto=${#this.idProduto}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'nomeEntrada'}]}]
}, 
idCalculo: {
name: 'idCalculo', 
type: 'string', 
decorators: [{name: 'NotRequired', declaration: '@NotRequired()', arguments: []}, {name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralVendasWhenLoaded()}calculos\', nameOfPropertyValue: \'id\', nameOfPropertyLabel: \'nome\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralVendasWhenLoaded()}calculos', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'nome'}]}]
}, 
valorMercadoHigher: {
name: 'valorMercadoHigher', 
type: 'number', 
decorators: [{name: 'NotRequired', declaration: '@NotRequired()', arguments: []}, {name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DefaultValue', declaration: '@DefaultValue({uriToGet: \'${getUrlRkMsCentralVendasWhenLoaded()}pesquisaPrecoMercado/${#this.idProduto}/zoom/higher\'})', arguments: [{uriToGet: '${getUrlRkMsCentralVendasWhenLoaded()}pesquisaPrecoMercado/${#this.idProduto}/zoom/higher'}]}]
}, 
valorMercadoLower: {
name: 'valorMercadoLower', 
type: 'number', 
decorators: [{name: 'NotRequired', declaration: '@NotRequired()', arguments: []}, {name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DefaultValue', declaration: '@DefaultValue({uriToGet: \'${getUrlRkMsCentralVendasWhenLoaded()}pesquisaPrecoMercado/${#this.idProduto}/zoom/lower\'})', arguments: [{uriToGet: '${getUrlRkMsCentralVendasWhenLoaded()}pesquisaPrecoMercado/${#this.idProduto}/zoom/lower'}]}]
}, 
valorMercadoModa: {
name: 'valorMercadoModa', 
type: 'number', 
decorators: [{name: 'NotRequired', declaration: '@NotRequired()', arguments: []}, {name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DefaultValue', declaration: '@DefaultValue({uriToGet: \'${getUrlRkMsCentralVendasWhenLoaded()}pesquisaPrecoMercado/${#this.idProduto}/zoom/moda\'})', arguments: [{uriToGet: '${getUrlRkMsCentralVendasWhenLoaded()}pesquisaPrecoMercado/${#this.idProduto}/zoom/moda'}]}]
}, 
quantidadeDeProdutosDisponiveis: {
name: 'quantidadeDeProdutosDisponiveis', 
type: 'number', 
decorators: [{name: 'NotRequired', declaration: '@NotRequired()', arguments: []}, {name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DefaultValue', declaration: '@DefaultValue({uriToGet: \'${getUrlRkMsCentralEstoqueWhenLoaded()}entradasProdutos/${#this.idEntradaProduto}/quantidadeDeProdutosDisponiveis\'})', arguments: [{uriToGet: '${getUrlRkMsCentralEstoqueWhenLoaded()}entradasProdutos/${#this.idEntradaProduto}/quantidadeDeProdutosDisponiveis'}]}]
}, 
valorUnitario: {
name: 'valorUnitario', 
type: 'number', 
decorators: [{name: 'NotRequired', declaration: '@NotRequired()', arguments: []}, {name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DefaultValue', declaration: '@DefaultValue({uriToGet: \'${getUrlRkMsCentralEstoqueWhenLoaded()}entradasProdutos/${#this.idEntradaProduto}/valorUnitario\'})', arguments: [{uriToGet: '${getUrlRkMsCentralEstoqueWhenLoaded()}entradasProdutos/${#this.idEntradaProduto}/valorUnitario'}]}]
}, 
valorVendaSugerido: {
name: 'valorVendaSugerido', 
type: 'number', 
decorators: [{name: 'NotRequired', declaration: '@NotRequired()', arguments: []}, {name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DefaultValue', declaration: '@DefaultValue({uriToGet: \'${getUrlRkMsCentralVendasWhenLoaded()}calculos/${#this.idCalculo}/resultado/?valor=${#this.valorUnitario}\'})', arguments: [{uriToGet: '${getUrlRkMsCentralVendasWhenLoaded()}calculos/${#this.idCalculo}/resultado/?valor=${#this.valorUnitario}'}]}]
}, 
descricao: {
name: 'descricao', 
type: 'string', 
decorators: [{name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'BigText', declaration: '@BigText()', arguments: []}, {name: 'DefaultValue', declaration: '@DefaultValue({uriToGet: \'${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/descricao\'})', arguments: [{uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/descricao'}]}]
}, 
imagensUrls: {
name: 'imagensUrls', 
type: 'Array<string>', 
decorators: [{name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DefaultValue', declaration: '@DefaultValue({uriToGet: \'${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/imagensUrls\'})', arguments: [{uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/imagensUrls'}]}]
}, 
atributos: {
name: 'atributos', 
type: 'Array<AtributoAnuncioProdutoML>', 
decorators: [{name: 'MappedBy', declaration: '@MappedBy(\'anuncioProduto\')', arguments: ['anuncioProduto']}, {name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DefaultValue', declaration: '@DefaultValue({uriToGet: \'${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/atributos\', typeReturn: \'\'})', arguments: [{uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/atributos', typeReturn: ''}]}]
}, 
opcoesEnvio: {
name: 'opcoesEnvio', 
type: 'OpcoesEnvioAnuncioProdutoML', 
decorators: [{name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}]
}, 
configuracoesMultiplicador: {
name: 'configuracoesMultiplicador', 
type: 'Array<ConfiguracaoMultiplicadorAnuncioProduto>', 
decorators: [{name: 'MappedBy', declaration: '@MappedBy(\'anuncioProduto\')', arguments: ['anuncioProduto']}, {name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}]
}
}
},AtributoAnuncioProdutoML: {
name: 'AtributoAnuncioProdutoML', 
relativePath: '\\src\\app\\services-and-entities\\entities\\atributo-anuncio-produto-ml.ts', 
newInstance: () => new AtributoAnuncioProdutoML(), 
fields: {
pk: {
name: 'pk', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}]
}, 
id: {
name: 'id', 
type: 'string', 
decorators: [{name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/anuncioProduto/atributos/tipos\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/anuncioProduto/atributos/tipos'}]}]
}, 
value_name: {
name: 'value_name', 
type: 'string', 
decorators: []
}
}
},AtributoProduto: {
name: 'AtributoProduto', 
relativePath: '\\src\\app\\services-and-entities\\entities\\atributo-produto.ts', 
newInstance: () => new AtributoProduto(), 
fields: {
id: {
name: 'id', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}]
}, 
tipoAtributoProdutoEnum: {
name: 'tipoAtributoProdutoEnum', 
type: 'string', 
decorators: [{name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralEstoqueWhenLoaded()}tiposAtributoProduto\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralEstoqueWhenLoaded()}tiposAtributoProduto'}]}]
}, 
value: {
name: 'value', 
type: 'string', 
decorators: []
}
}
},CalculoEVariavelOperacaoID: {
name: 'CalculoEVariavelOperacaoID', 
relativePath: '\\src\\app\\services-and-entities\\entities\\calculo-e-variavel-e-operacao-id.ts', 
newInstance: () => new CalculoEVariavelOperacaoID(), 
fields: {
idVariavelEOperacao: {
name: 'idVariavelEOperacao', 
type: 'number', 
decorators: [{name: 'IdPiece', declaration: '@IdPiece(\'variavelEOperacao\', \'VariavelEOperacao\')', arguments: ['variavelEOperacao','VariavelEOperacao']}]
}, 
idCalculo: {
name: 'idCalculo', 
type: 'number', 
decorators: [{name: 'IdPiece', declaration: '@IdPiece(\'calculo\', \'Calculo\')', arguments: ['calculo','Calculo']}]
}
}
},CalculoEVariavelEOperacao: {
name: 'CalculoEVariavelEOperacao', 
relativePath: '\\src\\app\\services-and-entities\\entities\\calculo-e-variavel-e-operacao.ts', 
newInstance: () => new CalculoEVariavelEOperacao(), 
fields: {
calculoEVariavelEOperacaoID: {
name: 'calculoEVariavelEOperacaoID', 
type: 'CalculoEVariavelOperacaoID', 
decorators: [{name: 'CompositeId', declaration: '@CompositeId()', arguments: []}]
}, 
variavelEOperacao: {
name: 'variavelEOperacao', 
type: 'VariavelEOperacao', 
decorators: []
}, 
posicao: {
name: 'posicao', 
type: 'number', 
decorators: [{name: 'OnlyInt', declaration: '@OnlyInt()', arguments: []}]
}
}
},Calculo: {
name: 'Calculo', 
relativePath: '\\src\\app\\services-and-entities\\entities\\calculo.ts', 
newInstance: () => new Calculo(), 
fields: {
id: {
name: 'id', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}]
}, 
nome: {
name: 'nome', 
type: 'string', 
decorators: []
}, 
variaveisEOperacoes: {
name: 'variaveisEOperacoes', 
type: 'Array<CalculoEVariavelEOperacao>', 
decorators: []
}
}
},CategoriaProduto: {
name: 'CategoriaProduto', 
relativePath: '\\src\\app\\services-and-entities\\entities\\categoria-produto.ts', 
newInstance: () => new CategoriaProduto(), 
fields: {
id: {
name: 'id', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}]
}, 
nome: {
name: 'nome', 
type: 'string', 
decorators: []
}, 
descricao: {
name: 'descricao', 
type: 'string', 
decorators: [{name: 'BigText', declaration: '@BigText()', arguments: []}, {name: 'NotRequired', declaration: '@NotRequired()', arguments: []}]
}, 
categoriaProdutoSuperior: {
name: 'categoriaProdutoSuperior', 
type: 'CategoriaProduto', 
decorators: [{name: 'NotRequired', declaration: '@NotRequired()', arguments: []}]
}
}
},ConfiguracaoMultiplicadorAnuncioProduto: {
name: 'ConfiguracaoMultiplicadorAnuncioProduto', 
relativePath: '\\src\\app\\services-and-entities\\entities\\configuracao-multiplicador-anuncio-produto.ts', 
newInstance: () => new ConfiguracaoMultiplicadorAnuncioProduto(), 
fields: {
id: {
name: 'id', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}]
}, 
available_quantity: {
name: 'available_quantity', 
type: 'number', 
decorators: [{name: 'OnlyInt', declaration: '@OnlyInt()', arguments: []}]
}, 
price: {
name: 'price', 
type: 'number', 
decorators: [{name: 'Money', declaration: '@Money()', arguments: []}]
}, 
listing_type_id: {
name: 'listing_type_id', 
type: 'string', 
decorators: [{name: 'DropDown', declaration: '@DropDown({uriToGetList: \'https://api.mercadolibre.com/sites/MLB/listing_types\', nameOfPropertyValue: \'id\', nameOfPropertyLabel: \'name\'})', arguments: [{uriToGetList: 'https://api.mercadolibre.com/sites/MLB/listing_types', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'}]}]
}
}
},EntradaProdutoID: {
name: 'EntradaProdutoID', 
relativePath: '\\src\\app\\services-and-entities\\entities\\entrada-produto-id.ts', 
newInstance: () => new EntradaProdutoID(), 
fields: {
idEntrada: {
name: 'idEntrada', 
type: 'number', 
decorators: [{name: 'IdPiece', declaration: '@IdPiece(\'entrada\', \'Entrada\')', arguments: ['entrada','Entrada']}]
}, 
idProduto: {
name: 'idProduto', 
type: 'number', 
decorators: [{name: 'IdPiece', declaration: '@IdPiece(\'produto\', \'Produto\')', arguments: ['produto','Produto']}]
}
}
},EntradaProduto: {
name: 'EntradaProduto', 
relativePath: '\\src\\app\\services-and-entities\\entities\\entrada-produto.ts', 
newInstance: () => new EntradaProduto(), 
fields: {
entradaProdutoID: {
name: 'entradaProdutoID', 
type: 'EntradaProdutoID', 
decorators: [{name: 'CompositeId', declaration: '@CompositeId()', arguments: []}]
}, 
produto: {
name: 'produto', 
type: 'Produto', 
decorators: []
}, 
valorTotal: {
name: 'valorTotal', 
type: 'number', 
decorators: [{name: 'Money', declaration: '@Money()', arguments: []}]
}, 
quantidade: {
name: 'quantidade', 
type: 'number', 
decorators: [{name: 'OnlyInt', declaration: '@OnlyInt()', arguments: []}]
}
}
},Entrada: {
name: 'Entrada', 
relativePath: '\\src\\app\\services-and-entities\\entities\\entrada.ts', 
newInstance: () => new Entrada(), 
fields: {
id: {
name: 'id', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}]
}, 
nome: {
name: 'nome', 
type: 'string', 
decorators: []
}, 
descricao: {
name: 'descricao', 
type: 'string', 
decorators: []
}, 
produtos: {
name: 'produtos', 
type: 'Array<EntradaProduto>', 
decorators: []
}
}
},Fabricante: {
name: 'Fabricante', 
relativePath: '\\src\\app\\services-and-entities\\entities\\fabricante.ts', 
newInstance: () => new Fabricante(), 
fields: {
id: {
name: 'id', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}]
}, 
nome: {
name: 'nome', 
type: 'string', 
decorators: []
}, 
contato: {
name: 'contato', 
type: 'string', 
decorators: [{name: 'BigText', declaration: '@BigText()', arguments: []}]
}
}
},OpcoesEnvioAnuncioProdutoML: {
name: 'OpcoesEnvioAnuncioProdutoML', 
relativePath: '\\src\\app\\services-and-entities\\entities\\opcoes-envio-anuncio-produto-ml.ts', 
newInstance: () => new OpcoesEnvioAnuncioProdutoML(), 
fields: {
id: {
name: 'id', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}]
}, 
nome: {
name: 'nome', 
type: 'string', 
decorators: []
}, 
store_pick_up: {
name: 'store_pick_up', 
type: 'boolean', 
decorators: []
}, 
local_pick_up: {
name: 'local_pick_up', 
type: 'boolean', 
decorators: []
}
}
},PalavrasChavePesquisaPrecoMercado: {
name: 'PalavrasChavePesquisaPrecoMercado', 
relativePath: '\\src\\app\\services-and-entities\\entities\\palavras-chave-pesquisa-preco-mercado.ts', 
newInstance: () => new PalavrasChavePesquisaPrecoMercado(), 
fields: {
id: {
name: 'id', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}]
}, 
idProduto: {
name: 'idProduto', 
type: 'number', 
decorators: [{name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralEstoqueWhenLoaded()}produtos/ativos\', nameOfPropertyValue: \'id\', nameOfPropertyLabel: \'codigoENome\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralEstoqueWhenLoaded()}produtos/ativos', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'codigoENome'}]}]
}, 
palavras: {
name: 'palavras', 
type: 'string', 
decorators: [{name: 'BigText', declaration: '@BigText()', arguments: []}]
}
}
},Produto: {
name: 'Produto', 
relativePath: '\\src\\app\\services-and-entities\\entities\\produto.ts', 
newInstance: () => new Produto(), 
fields: {
id: {
name: 'id', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}]
}, 
nome: {
name: 'nome', 
type: 'string', 
decorators: []
}, 
descricao: {
name: 'descricao', 
type: 'string', 
decorators: [{name: 'BigText', declaration: '@BigText()', arguments: []}]
}, 
codigo: {
name: 'codigo', 
type: 'string', 
decorators: []
}, 
codigoModelo: {
name: 'codigoModelo', 
type: 'string', 
decorators: []
}, 
categoriaProduto: {
name: 'categoriaProduto', 
type: 'CategoriaProduto', 
decorators: [{name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}]
}, 
fabricante: {
name: 'fabricante', 
type: 'Fabricante', 
decorators: []
}, 
atributos: {
name: 'atributos', 
type: 'Array<AtributoProduto>', 
decorators: []
}
}
},RelacaoCategoriaProdutoCategoriaMl: {
name: 'RelacaoCategoriaProdutoCategoriaMl', 
relativePath: '\\src\\app\\services-and-entities\\entities\\relacao-categoria-produto-categoria-ml.ts', 
newInstance: () => new RelacaoCategoriaProdutoCategoriaMl(), 
fields: {
idCategoriaProduto: {
name: 'idCategoriaProduto', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}, {name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralEstoqueWhenLoaded()}categoriasProdutos/search/findByFlagAtivoAndIdEstabelecimento?flagAtivo=true&idEstabelecimento=${getIdEstabelecimentoAtivo()}\', nameOfPropertyLabel: \'nome\', nameOfPropertyValue: \'id\', propertyOfReturnWithList: \'_embedded.objetos\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralEstoqueWhenLoaded()}categoriasProdutos/search/findByFlagAtivoAndIdEstabelecimento?flagAtivo=true&idEstabelecimento=${getIdEstabelecimentoAtivo()}', nameOfPropertyLabel: 'nome', nameOfPropertyValue: 'id', propertyOfReturnWithList: '_embedded.objetos'}]}]
}, 
category_id_root: {
name: 'category_id_root', 
type: 'string', 
decorators: [{name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categoriasRaiz\', nameOfPropertyValue: \'id\', nameOfPropertyLabel: \'name\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categoriasRaiz', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'}]}]
}, 
category_after_root: {
name: 'category_after_root', 
type: 'string', 
decorators: [{name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_id_root}\', nameOfPropertyValue: \'id\', nameOfPropertyLabel: \'name\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_id_root}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'}]}]
}, 
category_before_leaf: {
name: 'category_before_leaf', 
type: 'string', 
decorators: [{name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_after_root}\', nameOfPropertyValue: \'id\', nameOfPropertyLabel: \'name\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_after_root}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'}]}]
}, 
category_id: {
name: 'category_id', 
type: 'string', 
decorators: [{name: 'NotRequired', declaration: '@NotRequired()', arguments: []}, {name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_before_leaf}\', nameOfPropertyValue: \'id\', nameOfPropertyLabel: \'name\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_before_leaf}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'}]}]
}
}
},VariavelEOperacao: {
name: 'VariavelEOperacao', 
relativePath: '\\src\\app\\services-and-entities\\entities\\variavel-e-operacao.ts', 
newInstance: () => new VariavelEOperacao(), 
fields: {
id: {
name: 'id', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}]
}, 
nome: {
name: 'nome', 
type: 'string', 
decorators: []
}, 
operacao: {
name: 'operacao', 
type: 'string', 
decorators: [{name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralVendasWhenLoaded()}calculos/operacoes\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralVendasWhenLoaded()}calculos/operacoes'}]}]
}, 
tipoValorEmQueIncide: {
name: 'tipoValorEmQueIncide', 
type: 'string', 
decorators: [{name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralVendasWhenLoaded()}calculos/tiposValor\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralVendasWhenLoaded()}calculos/tiposValor'}]}]
}, 
valor: {
name: 'valor', 
type: 'number', 
decorators: [{name: 'Money', declaration: '@Money()', arguments: []}]
}, 
descricao: {
name: 'descricao', 
type: 'string', 
decorators: [{name: 'BigText', declaration: '@BigText()', arguments: []}]
}
}
}
};
static Decorators = {
BigText: {name: 'BigText', relativePath: '\\src\\commons\\metadata-generator\\annotations\\big-text.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,CompositeId: {name: 'CompositeId', relativePath: '\\src\\commons\\metadata-generator\\annotations\\composite-id.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,DefaultValue: {name: 'DefaultValue', relativePath: '\\src\\commons\\metadata-generator\\annotations\\default-value.ts', declarationParameters: 'config: ConfigDefaultValue' , parameters: {config: {name:'config',type:'ConfigDefaultValue',optional:false,index:0}}}
,DisabledToEdit: {name: 'DisabledToEdit', relativePath: '\\src\\commons\\metadata-generator\\annotations\\disabled-to-edit.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,DropDown: {name: 'DropDown', relativePath: '\\src\\commons\\metadata-generator\\annotations\\dropdown.ts', declarationParameters: 'config: ConfigDropDown' , parameters: {config: {name:'config',type:'ConfigDropDown',optional:false,index:0}}}
,GenerateMetadata: {name: 'GenerateMetadata', relativePath: '\\src\\commons\\metadata-generator\\annotations\\generate-metadata.ts', declarationParameters: '' , parameters: {}}
,HiddenIfNullOrEmpty: {name: 'HiddenIfNullOrEmpty', relativePath: '\\src\\commons\\metadata-generator\\annotations\\hidden-if-null-or-empty.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,IdPiece: {name: 'IdPiece', relativePath: '\\src\\commons\\metadata-generator\\annotations\\id-piece.ts', declarationParameters: 'namePropertyInOwner: string, metadataClassThatRepresents: string' , parameters: {namePropertyInOwner: {name:'namePropertyInOwner',type:'string',optional:false,index:0},metadataClassThatRepresents: {name:'metadataClassThatRepresents',type:'string',optional:false,index:1}}}
,Id: {name: 'Id', relativePath: '\\src\\commons\\metadata-generator\\annotations\\id.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,MappedBy: {name: 'MappedBy', relativePath: '\\src\\commons\\metadata-generator\\annotations\\mapped-by.ts', declarationParameters: 'nameProperty: string' , parameters: {nameProperty: {name:'nameProperty',type:'string',optional:false,index:0}}}
,Money: {name: 'Money', relativePath: '\\src\\commons\\metadata-generator\\annotations\\money.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,NotRequired: {name: 'NotRequired', relativePath: '\\src\\commons\\metadata-generator\\annotations\\not-required.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,NotShowInList: {name: 'NotShowInList', relativePath: '\\src\\commons\\metadata-generator\\annotations\\not-show-in-list.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,OnlyDecimal: {name: 'OnlyDecimal', relativePath: '\\src\\commons\\metadata-generator\\annotations\\only-decimal.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,OnlyInt: {name: 'OnlyInt', relativePath: '\\src\\commons\\metadata-generator\\annotations\\only-int.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}

}
}