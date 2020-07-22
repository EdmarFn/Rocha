
package br.com.magmatecnologia.b2w.feign.vos;

import java.util.List;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class Sku {

    private String id;
    private String name;
    private String description;
    private List<String> ean = null;
    private String height;
    private String width;
    private String length;
    private String weight;
    private String stockQuantity;
    private String enable;
    private Price price;
    private List<BrandPrice> brandPrices = null;
    private List<String> urlImage = null;
    private MarketStructure marketStructure;
    private List<AttributeValue> attributeValues = null;
    private List<AttributesVariable> attributesVariables = null;
    private String crossDocking;
    private String instructions;

}
