package br.com.magmatecnologia.feign.vos;
public class DescriptionItemMLVO {
 private String plain_text;


 
 public DescriptionItemMLVO(String descricao) {
	 this.plain_text = descricao;
 }
 
 // Getter Methods 

 public String getPlain_text() {
  return plain_text;
 }

 // Setter Methods 

 public void setPlain_text(String plain_text) {
  this.plain_text = plain_text;
 }
}