package br.com.magmatecnologia.utils;

import java.util.ArrayList;
import java.util.List;

import br.com.magmatecnologia.utils.enums.EnumLabeled;

public class UtilsEnum {
	public static <T extends EnumLabeled> T obterEnumLabeledPorLabel(T[] listaDeEnums, String textoLabel) {
		for (T enum1 : listaDeEnums) {
			if (enum1.getLabel().equals(textoLabel)) {
				return enum1;
			}
		}
		return null;
	}
	
	public static <T extends Enum<T>> List<String> toArrayOfString(Class<T> enumParam) {
		List<String> retorno = new ArrayList<String>();
		for (T enum1 : enumParam.getEnumConstants()) {
			retorno.add(enum1.name());
		}
		return retorno;
	}
	
	
}
