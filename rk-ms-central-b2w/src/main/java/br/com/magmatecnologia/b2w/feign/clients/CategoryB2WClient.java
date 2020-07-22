package br.com.magmatecnologia.b2w.feign.clients;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import br.com.magmatecnologia.b2w.feign.vos.category.CategoryVO;
import br.com.magmatecnologia.b2w.utils.ConstantesB2W;
import feign.Headers;
import feign.Param;

@FeignClient(name = "categorysB2WClient", url = ConstantesB2W.ENDERECO_API)
public interface CategoryB2WClient {
	@Headers("Authorization: {authorizationValue}")
	@GetMapping("/marketstructure/category")
	public List<CategoryVO> listCategorys(@Param("authorizationValue") String authorizationValue);

	@Headers("Authorization: {authorizationValue}")
	@GetMapping("/marketstructure/category/{CATEGORY_ID}/subcategory")
	public List<CategoryVO> listSubCategorys(@PathVariable("CATEGORY_ID") String idCategory,
			@Param("authorizationValue") String authorizationValue);

	@Headers("Authorization: {authorizationValue}")
	@GetMapping("/marketstructure/category/{CATEGORY_ID}/subcategory/{SUBCATEGORY_ID}/family")
	public List<CategoryVO> listFamilys(@PathVariable("CATEGORY_ID") String idCategory,
			@PathVariable("SUBCATEGORY_ID") String idSubCategory,
			@Param("authorizationValue") String authorizationValue);

	@Headers("Authorization: {authorizationValue}")
	@GetMapping("/marketstructure/category/{CATEGORY_ID}/subcategory/{SUBCATEGORY_ID}/family/{FAMILY_ID}/subfamily")
	public List<CategoryVO> listSubFamilys(@PathVariable("CATEGORY_ID") String idCategory,
			@PathVariable("SUBCATEGORY_ID") String idSubCategory, @PathVariable("FAMILY_ID") String idFamily,
			@Param("authorizationValue") String authorizationValue);
}