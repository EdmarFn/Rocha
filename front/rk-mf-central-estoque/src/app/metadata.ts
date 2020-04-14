import {AnuncioProduto} from  'src/app/services-and-entities/entities/anuncio-produto';

import {ClasseProduto} from  'src/app/services-and-entities/entities/classe-produto';

import {Entrada} from  'src/app/services-and-entities/entities/entrada';

import {GrupoItens} from  'src/app/services-and-entities/entities/grupo-itens';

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
decorators: []
}, 
title: {
name: 'title', 
type: 'string', 
decorators: []
}, 
category_id: {
name: 'category_id', 
type: 'string', 
decorators: [{name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categoriasRaiz\', nameOfPropertyValue: \'id\', nameOfPropertyLabel: \'name\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categoriasRaiz', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'}]}]
}, 
price: {
name: 'price', 
type: 'number', 
decorators: []
}, 
currency_id: {
name: 'currency_id', 
type: 'string', 
decorators: []
}, 
available_quantity: {
name: 'available_quantity', 
type: 'number', 
decorators: []
}, 
buying_mode: {
name: 'buying_mode', 
type: 'string', 
decorators: []
}, 
condition: {
name: 'condition', 
type: 'string', 
decorators: []
}, 
listing_type_id: {
name: 'listing_type_id', 
type: 'string', 
decorators: [{name: 'DropDown', declaration: '@DropDown({uriToGetList: \'${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_id}/listing_types\', nameOfPropertyValue: \'id\', nameOfPropertyLabel: \'name\'})', arguments: [{uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_id}/listing_types', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'}]}]
}, 
descricao: {
name: 'descricao', 
type: 'string', 
decorators: []
}, 
video_id: {
name: 'video_id', 
type: 'string', 
decorators: []
}, 
warranty: {
name: 'warranty', 
type: 'string', 
decorators: []
}, 
imagensUrls: {
name: 'imagensUrls', 
type: 'Array<string>', 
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
}
};
static Decorators = {
BigText: {name: 'BigText', relativePath: '\\src\\commons\\metadata-generator\\annotations\\big-text.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}
,DropDown: {name: 'DropDown', relativePath: '\\src\\commons\\metadata-generator\\annotations\\dropdown.ts', declarationParameters: 'config: ConfigDropDown' , parameters: {config: {name:'config',type:'ConfigDropDown',optional:false,index:0}}}
,GenerateMetadata: {name: 'GenerateMetadata', relativePath: '\\src\\commons\\metadata-generator\\annotations\\generate-metadata.ts', declarationParameters: '' , parameters: {}}
,Id: {name: 'Id', relativePath: '\\src\\commons\\metadata-generator\\annotations\\id.ts', declarationParameters: 'teste?: any' , parameters: {teste: {name:'teste',type:'any',optional:true,index:0}}}

}
}