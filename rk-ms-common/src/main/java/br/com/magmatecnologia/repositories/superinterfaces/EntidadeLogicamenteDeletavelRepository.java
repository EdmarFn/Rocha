package br.com.magmatecnologia.repositories.superinterfaces;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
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
	public void softDeleteById(ID id);

	@Query("update #{#entityName} e set e.flagAtivo=false where e=?1")
	@Modifying
	public void softDeleteByEntity(T entity);

	Page<T> findPageByFlagAtivo(Boolean flagAtivo, Pageable pageable);

	@Override
	default void delete(T entity) {
		softDeleteByEntity(entity);
	}

	@Override
	default void deleteById(ID id) {
		softDeleteById(id);
	}

	@Override
	default void deleteAll(Iterable<? extends T> entities) {
		entities.forEach(e -> softDeleteByEntity(e));
	}

	@Override
	default Page<T> findAll(Pageable pageable) {
		// TODO Auto-generated method stub
		return findPageByFlagAtivo(Boolean.TRUE, pageable);
	}

	@Override
	default void deleteAll() {
		// TODO Auto-generated method stub

	}


}
