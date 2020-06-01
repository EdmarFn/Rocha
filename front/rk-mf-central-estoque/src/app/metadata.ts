import {AnuncioProduto} from  'src/app/services-and-entities/entities/anuncio-produto';

import {CalculoEVariavelOperacaoID} from  'src/app/services-and-entities/entities/calculo-e-variavel-e-operacao-id';

import {CalculoEVariavelEOperacao} from  'src/app/services-and-entities/entities/calculo-e-variavel-e-operacao';

import {Calculo} from  'src/app/services-and-entities/entities/calculo';

import {ClasseProduto} from  'src/app/services-and-entities/entities/classe-produto';

import {Entrada} from  'src/app/services-and-entities/entities/entrada';

import {GrupoItens} from  'src/app/services-and-entities/entities/grupo-itens';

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
decorators: []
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
category_id: {
name: 'category_id', 
type: 'string', 
decorators: [{name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_after_root}\', nameOfPropertyValue: \'id\', nameOfPropertyLabel: \'name\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_after_root}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'}]}]
}, 
price: {
name: 'price', 
type: 'number', 
decorators: [{name: 'Money', declaration: '@Money()', arguments: []}]
}, 
available_quantity: {
name: 'available_quantity', 
type: 'number', 
decorators: [{name: 'OnlyInt', declaration: '@OnlyInt()', arguments: []}]
}, 
listing_type_id: {
name: 'listing_type_id', 
type: 'string', 
decorators: [{name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_id}/listing_types\', nameOfPropertyValue: \'id\', nameOfPropertyLabel: \'name\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_id}/listing_types', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'}]}]
}, 
descricao: {
name: 'descricao', 
type: 'string', 
decorators: [{name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'BigText', declaration: '@BigText()', arguments: []}]
}, 
imagensUrls: {
name: 'imagensUrls', 
type: 'Array<string>', 
decorators: []
}, 
mensagemDeErroNaPublicacao: {
name: 'mensagemDeErroNaPublicacao', 
type: 'string', 
decorators: [{name: 'NotShowInList', declaration: '@NotShowInList()', arguments: []}, {name: 'HiddenIfNullOrEmpty', declaration: '@HiddenIfNullOrEmpty()', arguments: []}, {name: 'DisabledToEdit', declaration: '@DisabledToEdit()', arguments: []}, {name: 'BigText', declaration: '@BigText()', arguments: []}]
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
},ClasseProduto: {
name: 'ClasseProduto', 
relativePath: '\\src\\app\\services-and-entities\\entities\\classe-produto.ts', 
newInstance: () => new ClasseProduto(), 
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
classeProdutoSuperior: {
name: 'classeProdutoSuperior', 
type: 'ClasseProduto', 
decorators: []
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
gruposDeItens: {
name: 'gruposDeItens', 
type: 'Array<GrupoItens>', 
decorators: []
}, 
informacoes: {
name: 'informacoes', 
type: 'string', 
decorators: [{name: 'BigText', declaration: '@BigText()', arguments: []}]
}
}
},GrupoItens: {
name: 'GrupoItens', 
relativePath: '\\src\\app\\services-and-entities\\entities\\grupo-itens.ts', 
newInstance: () => new GrupoItens(), 
fields: {
id: {
name: 'id', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()', arguments: []}]
}, 
classeProduto: {
name: 'classeProduto', 
type: 'ClasseProduto', 
decorators: []
}, 
quantidadeItens: {
name: 'quantidadeItens', 
type: 'number', 
decorators: []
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
,DisabledToEdit: {name: 'DisabledToEdit', relativePath: '\\src\\commons\\metadata-generator\\annotations\\disabled-to-edit.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,DropDown: {name: 'DropDown', relativePath: '\\src\\commons\\metadata-generator\\annotations\\dropdown.ts', declarationParameters: 'config: ConfigDropDown' , parameters: {config: {name:'config',type:'ConfigDropDown',optional:false,index:0}}}
,GenerateMetadata: {name: 'GenerateMetadata', relativePath: '\\src\\commons\\metadata-generator\\annotations\\generate-metadata.ts', declarationParameters: '' , parameters: {}}
,HiddenIfNullOrEmpty: {name: 'HiddenIfNullOrEmpty', relativePath: '\\src\\commons\\metadata-generator\\annotations\\hidden-if-null-or-empty.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,IdPiece: {name: 'IdPiece', relativePath: '\\src\\commons\\metadata-generator\\annotations\\id-piece.ts', declarationParameters: 'namePropertyInOwner: string, metadataClassThatRepresents: string' , parameters: {namePropertyInOwner: {name:'namePropertyInOwner',type:'string',optional:false,index:0},metadataClassThatRepresents: {name:'metadataClassThatRepresents',type:'string',optional:false,index:1}}}
,Id: {name: 'Id', relativePath: '\\src\\commons\\metadata-generator\\annotations\\id.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,Money: {name: 'Money', relativePath: '\\src\\commons\\metadata-generator\\annotations\\money.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,NotShowInList: {name: 'NotShowInList', relativePath: '\\src\\commons\\metadata-generator\\annotations\\not-show-in-list.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,OnlyDecimal: {name: 'OnlyDecimal', relativePath: '\\src\\commons\\metadata-generator\\annotations\\only-decimal.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,OnlyInt: {name: 'OnlyInt', relativePath: '\\src\\commons\\metadata-generator\\annotations\\only-int.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}

}
}