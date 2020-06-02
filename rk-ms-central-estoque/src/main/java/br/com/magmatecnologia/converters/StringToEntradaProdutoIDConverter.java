package br.com.magmatecnologia.converters;

import java.util.Map;

import br.com.magmatecnologia.entities.EntradaProdutoID;
import br.com.magmatecnologia.utils.UtilsChavesCompostas;

public class StringToEntradaProdutoIDConverter
{
 
	public static EntradaProdutoID convert(String from) {
		Map<String, Long> map = UtilsChavesCompostas.toMapComValoresDasChavesCompostas(from);
    	
		EntradaProdutoID entradaProdutoID = new EntradaProdutoID();
		entradaProdutoID.setIdEntrada(map.get(EntradaProdutoID.Fields.idEntrada));
		entradaProdutoID.setIdProduto(map.get(EntradaProdutoID.Fields.idProduto));
		return entradaProdutoID;
    }


}