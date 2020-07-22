
package br.com.magmatecnologia.b2w.feign.vos;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class Price {

    private String listPrice;
    private String sellPrice;

}
