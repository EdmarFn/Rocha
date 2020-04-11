import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { SimpleTableGenericComponent } from './components/simple-table-generic.component';
import { ButtonModule, KeyFilterModule } from 'primeng/primeng';
import {TooltipModule} from 'primeng/tooltip';
import {
  CurrencyMaskConfig,
  CURRENCY_MASK_CONFIG
} from 'ng2-currency-mask/src/currency-mask.config';
import { CurrencyMaskModule } from 'ng2-currency-mask';
export const CustomCurrencyMaskConfig: CurrencyMaskConfig = {
  align: 'right',
  allowNegative: true,
  decimal: ',',
  precision: 2,
  prefix: '',
  suffix: '',
  thousands: '.'
};
@NgModule({
  imports: [CommonModule, TableModule, ButtonModule, CurrencyMaskModule, KeyFilterModule, TooltipModule],
  declarations: [SimpleTableGenericComponent],
  providers: [{ provide: 'customCurrencyMaskConfig', useValue: CustomCurrencyMaskConfig }],
  exports: [SimpleTableGenericComponent]
})
export class SimpleTableGenericModule {}
