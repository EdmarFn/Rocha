package br.com.magmatecnologia.feign.vos;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

import br.com.magmatecnologia.entities.superclasses.EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper=false)
@Entity
@Table
public class TipoPublicacaoMLVO extends EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente{
 private String site_id;
 @Id
 private String id;
 private String name;
}