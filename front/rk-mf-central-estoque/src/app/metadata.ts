import {ClasseProduto} from  'src/app/services-and-entities/entities/classe-produto';

import {Entrada} from  'src/app/services-and-entities/entities/entrada';

import {GrupoItens} from  'src/app/services-and-entities/entities/grupo-itens';

export class Metadata {
static Classes = {ClasseProduto: {
name: 'ClasseProduto', 
relativePath: '\\src\\app\\services-and-entities\\entities\\classe-produto.ts', 
newInstance: () => new ClasseProduto(), 
fields: {
id: {
name: 'id', 
type: 'number', 
decorators: [{name: 'Id', declaration: '@Id()'}]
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
decorators: [{name: 'Id', declaration: '@Id()'}]
}, 
gruposDeItens: {
name: 'gruposDeItens', 
type: 'Array<GrupoItens>', 
decorators: []
}, 
informacoes: {
name: 'informacoes', 
type: 'string', 
decorators: [{name: 'BigText', declaration: '@BigText()'}]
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
decorators: [{name: 'Id', declaration: '@Id()'}]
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
BigText: {name: 'BigText', relativePath: '\\src\\app\\services-and-entities\\entities\\utils\\annotations\\big-text.ts'}
,GenerateMetadata: {name: 'GenerateMetadata', relativePath: '\\src\\app\\services-and-entities\\entities\\utils\\annotations\\generate-metadata.ts'}
,Id: {name: 'Id', relativePath: '\\src\\app\\services-and-entities\\entities\\utils\\annotations\\id.ts'}

}
}