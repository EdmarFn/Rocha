package br.com.magmatecnologia.feign.vos;

import java.util.ArrayList;
import java.util.List;

import javax.persistence.CascadeType;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.OneToMany;
import javax.persistence.Table;

import br.com.magmatecnologia.entities.superclasses.EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper=false)
@Entity
@Table
public class CategoriaMLVO extends EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente {
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)	
	private String id;
	private String name;
	private String picture;
	private String permalink;
	private Long total_items_in_this_category;
//	ArrayList<Object> path_from_root = new ArrayList<Object>();
	@OneToMany(cascade = CascadeType.DETACH, mappedBy = "categoriaSuperior")
	private List<CategoriaMLVO> children_categories = new ArrayList<CategoriaMLVO>();
	private String attribute_types;
//	Settings SettingsObject;
	private String meta_categ_id = null;
	private Boolean attributable;
	@ManyToOne
	@JoinColumn
	private CategoriaMLVO categoriaSuperior;
}