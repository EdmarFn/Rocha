package br.com.magmatecnologia.utils;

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
}
