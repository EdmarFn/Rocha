package br.com.magmatecnologia.feign.vos;
public class PictureItemMLVO {
 private String source;

 public PictureItemMLVO() {
	 
 }
 public PictureItemMLVO(String source) {
	this.source = source;
}
 
 // Getter Methods 

 public String getSource() {
  return source;
 }

 // Setter Methods 

 public void setSource(String source) {
  this.source = source;
 }
}