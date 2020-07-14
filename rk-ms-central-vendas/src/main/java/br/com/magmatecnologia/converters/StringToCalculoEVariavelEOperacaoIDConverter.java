package br.com.magmatecnologia.converters;

import java.util.HashMap;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import br.com.magmatecnologia.db.entitys.CalculoEVariavelEOperacaoID;

public class StringToCalculoEVariavelEOperacaoIDConverter
//  implements Converter<String, CalculoEVariavelEOperacaoID> 
{
 
//    @Override
    public static CalculoEVariavelEOperacaoID convert(String from) {
    	Matcher matcher = Pattern.compile("[A-Za-z]+\\(([A-Za-z=0-9, ]+)\\)").matcher(from);
    	String parametros = null;
    	if(matcher.find()) {
    		parametros = matcher.group(1);
    	}
    	Map<String, Long> map = new HashMap<>();
    	String[] valores = parametros.split(",");
    	for (int i = 0; i < valores.length; i++) {
    		String valor = valores[i];
    		String[] chaveEValor = valor.split("=");
    		map.put(chaveEValor[0].trim(), Long.parseLong(chaveEValor[1].trim()));
		}
    	
    	CalculoEVariavelEOperacaoID calculoEVariavelEOperacaoID = new CalculoEVariavelEOperacaoID();
        calculoEVariavelEOperacaoID.setIdCalculo(map.get(CalculoEVariavelEOperacaoID.Fields.idCalculo));
        calculoEVariavelEOperacaoID.setIdVariavelEOperacao(map.get(CalculoEVariavelEOperacaoID.Fields.idVariavelEOperacao));
        return calculoEVariavelEOperacaoID;
    }
}