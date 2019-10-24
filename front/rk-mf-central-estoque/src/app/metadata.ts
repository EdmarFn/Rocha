import {ClasseProduto} from  'src/app/services-and-entities/entities/classe-produto';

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
}
};
static Decorators = {
GenerateMetadata: {name: 'GenerateMetadata', relativePath: '\\src\\app\\services-and-entities\\entities\\utils\\annotations\\generate-metadata.ts'}
,Id: {name: 'Id', relativePath: '\\src\\app\\services-and-entities\\entities\\utils\\annotations\\id.ts'}

}
}