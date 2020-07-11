// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
// var os = require("os");

interface Configuracao {
	pathsToInspect: string[];
	markAboveClassToInspect: string;
	timeToInspect: number;
	pathOfMetadataClass: string;

}

interface ClasseEncontrada {
	nome: string;
	posicaoInicialConteudo: number;
	posicaoFinalConteudo: number;
	relativePath: string;
	conteudoFileOriginal: string;

}

interface FunctionExportedEncontrada {
	nome: string;
	relativePath: string;
	declarationParameters: string;
	parameters: Array<ParametroAnnotation>;


}
// this method is called when your extension is activated
// your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
	// console.log(teste);
	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, your extension "metadata-class-generator-typescript" is now active!');
	
	

	
	
	// vscode.workspace.findFiles()


	// The command has been defined in the package.json file
	// Now provide the implementation of the command with registerCommand
	// The commandId parameter must match the command field in package.json
	let disposable = vscode.commands.registerCommand('extension.generateMetadata', () => {
		// The code you place here will be executed every time your command is executed

		// Display a message box to the user
		const promise = gravarMetadados();
	});

	context.subscriptions.push(disposable);
}


function objectToString(objeto: any) {
	let retorno = '{';
	Object.keys(objeto).forEach((key:string) => {
		const valorPropriedade = objeto[key];
		if (valorPropriedade !== undefined && valorPropriedade !== null) {
			if (isNaN(valorPropriedade)) {
				retorno = `${retorno + key}:'${valorPropriedade}',`;
			} else {
				retorno = `${retorno + key}:${valorPropriedade},`;
			}
		}
	});
	retorno = removerUltimaVirgula(retorno);

	retorno = retorno + '}';
	return retorno;
}

function removerUltimaVirgula(retorno: string) {
	const posicaoVirgula = retorno.lastIndexOf(',');
	if (posicaoVirgula !== -1) {
		retorno = retorno.substring(0, posicaoVirgula);
	}
	return retorno;
}

function gravarMetadados() {
	return loadConfiguration().then(configuracao => {

		let classesEncontradas = new Array<ClasseEncontrada>();
		let descricaoDasFunctionsExportedsFinal = new Array<string>();
		const promisesDescricaoDasClasses = new Array<Promise<Array<ClasseEncontrada>>>();
		const promisesDescricaoDasFunctionsExporteds = new Array<Promise<Array<string>>>();
			
		configuracao.pathsToInspect.forEach(pathToInspect => {
			promisesDescricaoDasClasses.push(getClassesMarked(obterEnderecoPastaRaiz() + pathToInspect, configuracao.markAboveClassToInspect));
		});

		configuracao.pathsToInspect.forEach(pathToInspect => {
			promisesDescricaoDasFunctionsExporteds.push(getDescriptionOfAnnotations(obterEnderecoPastaRaiz() + pathToInspect, configuracao.markAboveClassToInspect));
		});

		Promise.all(promisesDescricaoDasClasses).then(arrayDeArrayDescricoesClasses => {
			arrayDeArrayDescricoesClasses.forEach(arrayDescricoesClasses => {
				classesEncontradas = classesEncontradas.concat(arrayDescricoesClasses);
			});

			Promise.all(promisesDescricaoDasFunctionsExporteds).then(arrayDeArrayDescricoesFunctionsExporteds => {

				arrayDeArrayDescricoesFunctionsExporteds.forEach(arrayDescricoesFunctionsExporteds => {
					descricaoDasFunctionsExportedsFinal = descricaoDasFunctionsExportedsFinal.concat(arrayDescricoesFunctionsExporteds);
				});

				
				gravarMetadados(classesEncontradas, descricaoDasFunctionsExportedsFinal);


			});
		});

		function gravarMetadados(classesEncotradas: Array<ClasseEncontrada>, descricaoDasFunctionsExported: Array<string>) {
			const descricaoDasClasse = getArrayOfDescriptionsOfPropriedadesDasClasses(classesEncontradas);

			let contentOfMetadataFile = '';
			classesEncotradas.forEach(classeEncontrada => {
				contentOfMetadataFile += 'import {'+classeEncontrada.nome+'} from  \''+(classeEncontrada.relativePath.replace('.ts', '').split('\\\\').join('/')).replace('/','')+'\';' + os.EOL + os.EOL;
			});

			contentOfMetadataFile += 'export class Metadata {';
			contentOfMetadataFile += os.EOL;
			contentOfMetadataFile += 'static Classes = {';
			contentOfMetadataFile += descricaoDasClasse.join(',');
			contentOfMetadataFile += os.EOL;
			contentOfMetadataFile += '};';
			contentOfMetadataFile += os.EOL;
			contentOfMetadataFile += 'static Decorators = {';
			contentOfMetadataFile += os.EOL;
				contentOfMetadataFile += descricaoDasFunctionsExported.join(',');
				contentOfMetadataFile += os.EOL;
				contentOfMetadataFile += '}';
				contentOfMetadataFile += os.EOL;
				contentOfMetadataFile += '}';
				fs.writeFile(obterEnderecoPastaRaiz() + path.sep + configuracao.pathOfMetadataClass, contentOfMetadataFile, (error => {
					if(error) {
						throw error;
					} else {
						vscode.window.showInformationMessage('Metadados gerados com sucesso');
					}
				}));

		 }
			
	});
}


function getArrayOfDescriptionsOfPropriedadesDasClasses(classes: Array<ClasseEncontrada>) {
	const propriedades = new Array<string>();
	classes.forEach(classe => {
							if (classe.posicaoFinalConteudo) {
								propriedades.push(descreverPropriedadesDaClasse(classe as ClasseEncontrada, classe.conteudoFileOriginal));
							}
						});
						return propriedades;
}

function getClassesMarked(enderecoToInspect: string, markToFind: string): Promise<ClasseEncontrada[]> {
	return walkAsync(enderecoToInspect, []).then((pathFiles: String[]) => {
		let classesEncontradas = new Array<ClasseEncontrada>();
		const promises = new Array<Promise<Array<ClasseEncontrada>>>();
		pathFiles.forEach(pathFile => {
			const promiseDescricaoPropriedadesClasse = new Promise<Array<ClasseEncontrada>>((resolve, reject) => {
				fs.readFile(pathFile + '', (error, data) => {
					if (error) {
					}
					else {
						const conteudoFile = data.toString();
						const relativePath = pathFile.replace(obterEnderecoPastaRaiz(), '').split('\\').join('\\\\');
						const classesEncontradasNoArquivo = getClassesBuscadas(conteudoFile, markToFind, relativePath);
						const propriedades = new Array<string>();
						classesEncontradasNoArquivo.forEach(classe => {
							classe.conteudoFileOriginal = conteudoFile;
							// if (classe.posicaoFinalConteudo) {
							// 	propriedades.push(descreverPropriedadesDaClasse(classe as ClasseEncontrada, conteudoFile));
							// }
						});
						resolve(classesEncontradasNoArquivo);
						// resolve(propriedades.join(','));
					}
				});
			});
			promises.push(promiseDescricaoPropriedadesClasse);
			
		});
		return Promise.all(promises).then(responses => {
			responses.forEach(response => {
				// if(response !== '') {
					classesEncontradas = classesEncontradas.concat(response);
				// }
			});
			return classesEncontradas;
		});
	});
}


function getDescriptionOfClassesMarked(enderecoToInspect: string, markToFind: string): Promise<string[]> {
	return walkAsync(enderecoToInspect, []).then((pathFiles: String[]) => {
		const descricoesDeClassesEncontradasNosArquivos = new Array<string>();
		const promises = new Array<Promise<string>>();
		pathFiles.forEach(pathFile => {
			const promiseDescricaoPropriedadesClasse = new Promise<string>((resolve, reject) => {
				fs.readFile(pathFile + '', (error, data) => {
					if (error) {
					}
					else {
						const conteudoFile = data.toString();
						const relativePath = pathFile.replace(obterEnderecoPastaRaiz(), '').split('\\').join('\\\\');
						const classesEncontradasNoArquivo = getClassesBuscadas(conteudoFile, markToFind, relativePath);
						const propriedades = new Array<string>();
						classesEncontradasNoArquivo.forEach(classe => {
							if (classe.posicaoFinalConteudo) {
								propriedades.push(descreverPropriedadesDaClasse(classe as ClasseEncontrada, conteudoFile));
							}
						});
						resolve(propriedades.join(','));
					}
				});
			});
			promises.push(promiseDescricaoPropriedadesClasse);
			
		});
		return Promise.all(promises).then(responses => {
			responses.forEach(response => {
				if(response !== '') {
					descricoesDeClassesEncontradasNosArquivos.push(response);
				}
			});
			return descricoesDeClassesEncontradasNosArquivos;
		});
	});
}

function getDescriptionOfAnnotations(enderecoToInspect: string, markToFind: string): Promise<string[]> {
	return walkAsync(enderecoToInspect, []).then((pathFiles: String[]) => {
		const descricoesDeAnnotationsEncontradasNosArquivos = new Array<string>();
		const promises = new Array<Promise<string>>();
		pathFiles.forEach(pathFile => {
			const promiseDescricaoAnnotationsExported = new Promise<string>((resolve, reject) => {
				fs.readFile(pathFile + '', (error, data) => {
					if (error) {
					}
					else {
						const conteudoFile = data.toString();
						const relativePath = pathFile.replace(obterEnderecoPastaRaiz(), '').split('\\').join('\\\\');
						const functionsExportedEncontradas = getFunctionsExported(conteudoFile, markToFind, relativePath);
						const functionsExportedDescricao = new Array<string>();
						functionsExportedEncontradas.forEach((functionExported: FunctionExportedEncontrada) => {
							const parametersOfFunction = functionExported.parameters;
							const parametersOfFunctionToText = new Array<string>();
							// tslint:disable-next-line:no-unused-expression
							let texto = "{";
							// tslint:disable-next-line:no-unused-expression
							parametersOfFunction && parametersOfFunction.forEach((parameter) => {
								texto = texto  + parameter.name + ': ';
								texto = texto + objectToString(parameter) + ',';
								// parametersOfFunctionToText.push(objectToString(parameter));
							});
							texto = removerUltimaVirgula(texto);
							texto = texto + '}';
							// const textoFunctionsExported = parametersOfFunction ? '['+ (parametersOfFunction.length > 0 ? '\'': '')+ functionExported.parameters.join('\'').toString() + (parametersOfFunction.length > 0 ? '\'': '') + ']' : '[]';
							let descriptionFunctionExported = functionExported.nome + ': {name: \'' + functionExported.nome + '\', relativePath: \'' + functionExported.relativePath + '\', declarationParameters: \'' + functionExported.declarationParameters + '\' , parameters: '+(texto)+'}';
							descriptionFunctionExported += os.EOL;
							functionsExportedDescricao.push(descriptionFunctionExported);
						});
						resolve(functionsExportedDescricao.join(','));
					}
				});
			});
			promises.push(promiseDescricaoAnnotationsExported);
			
		});
		return Promise.all(promises).then(responses => {
			responses.forEach(response => {
				if(response !== '') {
					descricoesDeAnnotationsEncontradasNosArquivos.push(response);
				}
			});
			return descricoesDeAnnotationsEncontradasNosArquivos;
		});
	});
}

function descreverPropriedadesDaClasse(classe: ClasseEncontrada, conteudoFile: string) {
	let propriedades = classe.nome + ': {';
	propriedades += os.EOL;
	propriedades += 'name' + ': \''+classe.nome +'\', ';
	propriedades += os.EOL;
	propriedades += 'relativePath' + ': \''+classe.relativePath +'\', ';
	propriedades += os.EOL;
	propriedades += 'newInstance' + ': () => new '+classe.nome +'(), ';
	propriedades += os.EOL;
	propriedades += 'fields' + ': {';
	//o regex abaixo deve ser o mesmo regex que está no método que busca annotations
	let regexToFindPropriedades = /([A-z]+)[\s]*:[\s]*([A-z<>]+)[\s]*[;=]/g;
	let match = null;
	
		let isFirsIterate = true;
	const conteudoClasse = conteudoFile.substring(classe.posicaoInicialConteudo, classe.posicaoFinalConteudo);
		while ((match = regexToFindPropriedades.exec(conteudoClasse)) !== null) {
			if (!isFirsIterate) {
				propriedades += ", ";
			}
			else {
				isFirsIterate = false;
			}
			const nomeDaVariavel = match[1];
			propriedades += os.EOL;
			propriedades += nomeDaVariavel + ": {";
			propriedades += os.EOL;
			propriedades += 'name: ' + '\'' + nomeDaVariavel + '\', ';
			propriedades += os.EOL;
			propriedades += 'type: ' + '\'' + match[2] + '\', ';
			propriedades += os.EOL;
			propriedades += 'decorators: ' + obterAnnotationsDeUmaPropriedade(match.index, match[0], conteudoClasse);
			propriedades += os.EOL;
			propriedades += "}";
		}
		propriedades += os.EOL;
	propriedades += '}';
	propriedades += os.EOL;
	propriedades += '}';
	return propriedades;
}

function obterAnnotationsDeUmaPropriedade(indexInicioPropriedade: number, declaracaoPropriedade: string, conteudoDaClasse: string): string {
	let retorno = '[';
	let matchOfRegexToFindAnnotation = null;
	let regexToFindAnnotation = /(@?)([A-z0-9]+)\([{}$/A-z,_.&# :=>\(\)?\'0-9]*\)/g;
	let isFirsIterate = true;
	while ((matchOfRegexToFindAnnotation = regexToFindAnnotation.exec(conteudoDaClasse)) !== null) {
		


		const regexFuncoes = /(@?)[A-z0-9]+\([{}A-z, :=>\(\)?\'0-9]*\)((?![}])[: {]){1}/g;
		const posicaoAposMatchOfAnnotation = matchOfRegexToFindAnnotation.index + matchOfRegexToFindAnnotation[0].length;
		//o regex abaixo deve ser o mesmo regex que está no método anterior de descrever propriedades. Nãõ
		// dá para compartilhar misteriosamente, comportamento fica todo doidão
		const regexToFindPropriedades = /([A-z]+)[\s]*:[\s]*([A-z<>]+)[\s]*[;=]/g;
		

		const conteudoDaClasseAposAnnotation = conteudoDaClasse.substr(posicaoAposMatchOfAnnotation, conteudoDaClasse.length);

		let matchOfRegexFuncoes = null;
		while((matchOfRegexFuncoes = regexFuncoes.exec(conteudoDaClasseAposAnnotation)) !== null) {
			if(matchOfRegexFuncoes[1] !== '@') {
				break;
			}
		}
		const matchOfRegexPropriedade = regexToFindPropriedades.exec(conteudoDaClasseAposAnnotation);

		const flagIfPrimeiroGroupIsArroba = matchOfRegexToFindAnnotation[1] === '@';
		const flagIfPosicaoAntesDoInicioDaPropriedade = matchOfRegexToFindAnnotation.index < indexInicioPropriedade;
		const flagIfPropriedadeIteradaIsSamePropriedadeInformada = matchOfRegexPropriedade && (matchOfRegexPropriedade[0] === declaracaoPropriedade);
		const flagSeConteudoIsExatamenteAnteriorAoInicioDaPropriedadeInformada = matchOfRegexPropriedade && ((matchOfRegexPropriedade.index + posicaoAposMatchOfAnnotation) === indexInicioPropriedade);
		if(flagIfPrimeiroGroupIsArroba
			&& flagIfPosicaoAntesDoInicioDaPropriedade
			&& matchOfRegexPropriedade
			&& flagSeConteudoIsExatamenteAnteriorAoInicioDaPropriedadeInformada
			&& flagIfPropriedadeIteradaIsSamePropriedadeInformada
			&& (!matchOfRegexFuncoes || indexInicioPropriedade < (matchOfRegexFuncoes.index + posicaoAposMatchOfAnnotation))) {

			if (!isFirsIterate) {
				retorno += ", ";
			} else {
				isFirsIterate = false;
			}
			const declaration = matchOfRegexToFindAnnotation[0];
			const posicaoAbreParentesis = declaration.indexOf('(');
			const posicaoFechaParentesis = declaration.lastIndexOf(')');

			const argumentosDaAnnotation = new Array<string>();
			if (posicaoAbreParentesis !== -1 && posicaoFechaParentesis !== -1 && (posicaoAbreParentesis + 1) !== posicaoFechaParentesis) {
				const regexArgumentosAnnotation = /[ ]?['"]?(({.*}|['"]{1}[a-zA-Z0-9$-]+['"]{1}|[0-9]+))['"]?[,]?/g;
				const trechoArgumentos = declaration.substring(posicaoAbreParentesis + 1, posicaoFechaParentesis);
				let matchRegexArgumentosAnnotation = null;
				
				while((matchRegexArgumentosAnnotation = regexArgumentosAnnotation.exec(trechoArgumentos)) !== null) {
					argumentosDaAnnotation.push(matchRegexArgumentosAnnotation[1]);
				}
					
			}
			retorno += '{name: \''+ matchOfRegexToFindAnnotation[2] + '\', declaration: \''+declaration.split('\'').join('\\\'')+'\', arguments: [' + argumentosDaAnnotation.toString() +']}';
		}
	}

	retorno += ']';

	return retorno;
}

 function walkAsync(dir: string, filelist = new Array<String>()) {
	return new Promise<Array<String>>((resolve, reject) => {
		const files = fs.readdirSync(dir);
		files.forEach(function(file) {
		  if (fs.statSync(path.join(dir, file)).isDirectory()) {
			filelist = walkSync(path.join(dir, file), filelist);
		  }
		  else {
			filelist.push(dir + path.sep + file);
		  }
		});
		resolve(filelist);
	});
  }

  function walkSync(dir: string, filelist = new Array<String>()) {
		const files = fs.readdirSync(dir);
		files.forEach(function(file) {
		  if (fs.statSync(path.join(dir, file)).isDirectory()) {
			filelist = walkSync(path.join(dir, file), filelist);
		  }
		  else {
			filelist.push(dir + path.sep + file);
		  }
		});
		return filelist;
  }

  interface ParametroAnnotation {
	name: string;
	type: string;
	optional: boolean;
	index: number;
  }
function getFunctionsExported(conteudoFile: string, markToFind: string, relativePath: string): Array<FunctionExportedEncontrada> {
	let regexp = new RegExp('export function ([A-z_$][A-z0-9]*)[(]([A-z, :=>\(\)?\'0-9]*)[)]', 'g');
	let match = null;
	const functionsExportedEncontradas = new Array<FunctionExportedEncontrada>();
	while((match =regexp.exec(conteudoFile)) !== null) {
		const parameters = new Array<ParametroAnnotation>();
		const declarationParameters = match[2];
		if(declarationParameters && declarationParameters !== '') {
			const declarationParametersSeparatedByComma = declarationParameters.split(',');
			declarationParametersSeparatedByComma.forEach((declarationParameter: string, index) => {
				const nomeETipo = declarationParameter.split(':');
				const nomeWithOptional = nomeETipo[0].trim();
				const type = nomeETipo.length > 1 && nomeETipo[1] !== null ? nomeETipo[1].trim() : '';
				const optional = nomeWithOptional.indexOf('?') !== -1 && nomeWithOptional.indexOf('?') === (nomeWithOptional.length - 1);
				const name = nomeWithOptional.replace('?', '');
				parameters.push({name, type, optional, index});
			});
		}
		functionsExportedEncontradas.push({nome: match[1], relativePath: relativePath, declarationParameters: match[2], parameters});
	}

	return functionsExportedEncontradas;

}


function getClassesBuscadas(conteudoFile: string, markToFind: string, relativePath: string) {
	let regexp = new RegExp(markToFind.replace('(','[(]').replace(')','[)]') + '((?!{|:).|[\r\t\n])*class ([A-Za-z_$][A-Za-z_$0-9]*)((?!{).|[\r\t\n])*([{])', 'g');
	let match = null;
	const classesEncontradas = new Array<ClasseEncontrada>();
	while((match =regexp.exec(conteudoFile)) !== null) {
		const posicaoInicialDoConteudoDeUmaClasseMatched = match.index + match[0].length;
		let posicaoFinalDoConteudoDeUmaClasseMatched = null;
		let conteudoTemp = conteudoFile.substring(posicaoInicialDoConteudoDeUmaClasseMatched, conteudoFile.length);
		
		let matchChaves = null;
		let regexpToFindLastChave = /((?!{|}).|[\t\r\n])*([}{])/g;
		

		let chavesFechamentoQueDevemSerEncontradasAntesDeSerADaClasse = 0;
		while((matchChaves =regexpToFindLastChave.exec(conteudoTemp)) !== null) {
			// console.log(matchChaves);
			if(matchChaves[2] === '}') {
				if(chavesFechamentoQueDevemSerEncontradasAntesDeSerADaClasse === 0) {
					posicaoFinalDoConteudoDeUmaClasseMatched = posicaoInicialDoConteudoDeUmaClasseMatched + matchChaves.index + matchChaves[0].length;
					break;
				} else {
					chavesFechamentoQueDevemSerEncontradasAntesDeSerADaClasse--;
				}
			} else if(matchChaves[2] === '{') {
				chavesFechamentoQueDevemSerEncontradasAntesDeSerADaClasse++;
			} else {
				throw new Error("Fluxo inesperado");
			}

		}
		if(posicaoFinalDoConteudoDeUmaClasseMatched !== null) {
			classesEncontradas.push({nome: match[2], posicaoInicialConteudo: posicaoInicialDoConteudoDeUmaClasseMatched, posicaoFinalConteudo: posicaoFinalDoConteudoDeUmaClasseMatched, relativePath: relativePath, conteudoFileOriginal: ''});
		}
	}


	return classesEncontradas;
	
}



function loadConfiguration() {

	const configuracoesPadrao: Configuracao = {
		pathsToInspect: [],
		/* example: Component, Service, if its empty,
		go inspect all*/
		markAboveClassToInspect: '//@Test',
		/* time is in seconds. */
		timeToInspect: 10,
		pathOfMetadataClass: './metadata.ts'
	};


	return new Promise<Configuracao>((resolve, reject) => {
		if(!vscode.workspace.workspaceFolders) {
			throw new Error('Um workspace deve ser selecionado');
		}
		const enderecoPastaRaiz = obterEnderecoPastaRaiz();
		configuracoesPadrao.pathsToInspect.push('src'+ path.sep+ 'app' + path.sep + 'entities');
		configuracoesPadrao.pathOfMetadataClass = 'src'+ path.sep+ 'app' + path.sep + 'metadata.ts';
	const enderecoArquivoDeConfiguracoesMetadataGenerator = enderecoPastaRaiz + path.sep + 'metadata-generator-typescript.config.json';
	fs.readFile(enderecoArquivoDeConfiguracoesMetadataGenerator, (err, data) => {
		if (err && (err as any).errno === -4058) {
			fs.writeFile(enderecoArquivoDeConfiguracoesMetadataGenerator, JSON.stringify(configuracoesPadrao), (error) => {
				if(!error) {
					resolve(configuracoesPadrao);
					throw new Error('Houve um problema na hora de salvar o arquivo de configuração!');
				} else {
					resolve(configuracoesPadrao);
				}
			});
		} else if(err) {
			reject(err);
		} else {
			resolve(JSON.parse(data.toString()));
		}
		
	});
	});
}

function obterEnderecoPastaRaiz(): string {
	if(vscode && vscode.workspace && vscode.workspace.workspaceFolders && vscode.workspace.workspaceFolders.length > 0) {
		return vscode.workspace.workspaceFolders[0].uri.fsPath;
	} else {
	 throw new Error('Não foi possível obter o endereço do projeto');
	}
		
}

// this method is called when your extension is deactivated
export function deactivate() {}
 