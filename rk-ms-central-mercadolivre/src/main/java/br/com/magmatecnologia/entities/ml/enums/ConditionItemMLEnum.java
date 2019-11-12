package br.com.magmatecnologia.entities.ml.enums;

import br.com.magmatecnologia.utils.enums.EnumLabeled;

public enum ConditionItemMLEnum implements EnumLabeled{
	USED("used"), NEW("new");
	
	
	private String value;
	private ConditionItemMLEnum(String value) {
		this.value = value;
	}
	@Override
	public String getLabel() {
		// TODO Auto-generated method stub
		return getValue();
	}
	
	public String getValue() {
		return value;
	}
}
