
package br.com.magmatecnologia.b2w.feign.vos;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProdutoB2W {

    private String id;
    private String name;
    private List<Sku> sku = null;
    private Manufacturer manufacturer;
    private String deliveryType;
    private Nbm nbm;

}
