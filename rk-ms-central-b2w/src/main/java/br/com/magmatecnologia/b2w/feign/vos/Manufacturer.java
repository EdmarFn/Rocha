
package br.com.magmatecnologia.b2w.feign.vos;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class Manufacturer {

    private String warrantyTime;
    private String model;
    private String name;

}
