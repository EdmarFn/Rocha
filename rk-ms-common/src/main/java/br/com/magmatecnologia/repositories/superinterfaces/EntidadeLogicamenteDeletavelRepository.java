package br.com.magmatecnologia.repositories.superinterfaces;

import java.util.List;

import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.NoRepositoryBean;
import org.springframework.data.repository.PagingAndSortingRepository;

import br.com.magmatecnologia.entities.superclasses.EntidadeLogicamenteDeletavel;

@NoRepositoryBean
public interface EntidadeLogicamenteDeletavelRepository<T extends EntidadeLogicamenteDeletavel, ID>
		extends PagingAndSortingRepository<T, ID>, CrudRepository<T, ID> {

	@Override
	@Query("select e from #{#entityName} e where e.flagAtivo=true")
	public List<T> findAll();
	
	public List<T> findByFlagAtivo(Boolean flagAtivo);

	// Look up deleted entities
	@Query("select e from #{#entityName} e where e.flagAtivo=false")
	public List<T> recycleBin();

	// Soft delete.
	@Query("update #{#entityName} e set e.flagAtivo=false where e.id=?1")
	@Modifying
	public void softDelete(String id);


}
