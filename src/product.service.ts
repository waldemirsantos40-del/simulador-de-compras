import { Injectable, signal } from '@angular/core';

export interface Product {
  code: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  products = signal<Product[]>([
    {
      code: 'TN2370-GEN',
      name: 'CARTUCHO TONER BROTHER HL-L2320 2,6K 1M03',
      description: 'Cartucho de toner compativel para uso em Brother DCPL2520DW Brother DCPL2540DW Brother HLL2300D Brother HLL2305W Brother HLL2320D Brother HLL2340DW Brother HLL2360DW Brother HLL2380DW Brother MFCL2700DW Brother MFCL2705DW Brother MFCL2720DW Brother MFCL2740DW Ref. TN2370 TN660 TN-660 TN2340 TN-2340 2.600 paginas 5% cobertura prod compativel',
      price: 66.83,
      quantity: 0
    },
    {
      code: 'TN3662Xl-GEN',
      name: 'Cartucho Toner Brother DCP-L5662DN 25K',
      description: 'Cartucho Toner Brother Brother HLL5212DN Brother HLL5212DW Brother HLL6412DW Brother HL-L5212DN Brother HL-L5212DW Brother HL-L6412DW Brother DCPL5512DN Brother DCPL5662DN Brother DCP-L5512DN Brother DCP-L5662DN Brother MFCL5912DW Brother MFCL6912DW Brother MFC-L5912DW Brother MFC-L6912DW TN3662XLSBR TN3662 TN-3662 TN3662XLS 25.000 PAGINAS',
      price: 273.01,
      quantity: 0
    },
    {
      code: 'TN450-GEN',
      name: 'CARTUCHO TONER BROTHER DCP7065 2,6K 1M03 (INDISPONÍVEL)',
      description: 'Cartucho de toner compativel para Brother HL2220 Brother HL2230 Brother HL2240 Brother HL2240D Brother HL2270DW Brother HL2280DW Brother MFC7360N Brother MFC7460DN Brother MFC7860DW Ref. csprinter.com TN450 TN-450 TN420 TN-420 2.600 pag. 5% cobertura',
      price: 0,
      quantity: 0
    },
    {
      code: 'TN550-G1',
      name: 'ENGRENAGEM CART TONER TN550 DCP8065 G323',
      description: 'Engrenagem do cartucho de toner para Brother DCP8060, Brother DCP8065DN, Brother HL5240, Brother HL5250DN, Brother HL5250DNT, Brother HL5280DW, Brother MFC8460N, Brother MFC8660DN, Brother MFC8670DN, Brother MFC8860DN, Brother MFC8870DW Ref. csprinter.com TN-550 TN550 TN580 TN-580',
      price: 1.94,
      quantity: 0
    },
    {
      code: 'TN580-CHI',
      name: 'CARTUCHO TONER TN580 TN650 1M04',
      description: 'Cartucho de Toner compatível paraBrother DCP8060 Brother DCP8065DN Brother HL5240 Brother HL5250DN Brother HL5250DNT Brother HL5280DW Brother MFC8460N Brother MFC8660DN Brother MFC8670DN Brother MFC8860DN Brother MFC8870DW Brother DCP8080DN Brother DCP8085DN Brother HL5340D Brother HL5370DW Brother HL5370DWT Brother MFC8480DN Brother MFC8680DN Brother MFC8890DW Minolta Bizhub 20 Ref. TN650 TN-650 TN580 TN-580 / marca: mytoner',
      price: 85.79,
      quantity: 0
    },
    {
      code: 'TN720-CHI',
      name: 'CARTUCHO TONER BROTHER HL5440 DCP8155 2M03',
      description: 'Cartucho de toner compatível para uso em Brother DCP8110 DN DCP8150DN DCP8155DN HL5450DN HL5470DW HL5470DWT HL6180DW HL6180DWT MFC8510DN MFC8710DW MFC8810DW MFC8910DW MFC8950DW MFC8950DWT Canon MFC8910DW MFC8950DW MFC8950DWT DCP8110DN DCP8150DN DCP8155DN HL5450DN HL5445D HL5440D HL5470DW HL5470DW HL6180DW HL6180DWT MFC8510DN MFC8520DN MFC8515DN MFC8710DW MFC8910DW MFC8950DW MFC8950DWT DCP8110 DN DCP8150DN DCP8155DN HL5450DN HL5470DW HL5470DWT HL6180DW HL6180DWT MFC8510DN MFC8710DW MFC8810DW MFC8910DW MFC8950DW MFC8950DWT Canon MFC8910DW MFC8950DW MFC8950DWTRef. CSPRINTER.COM TN-720 TN-750 TN750 BROTHER DCP8112DN DCP8152DN DCP8157DN HL5452DN HL5472DW HL5472DWT HL6182DW HL6182DWT MFC8512DN MFC8712DW MFC8912DW MFC8950DW MFC8952DW MFC8952DWT Ref. CSPRINTER TN750 TN750 TN3382 TN3382 HL6180DW HL6180DWT MFC8950DW MFC8950DWT DCP8110DN DCP8150DN DCP8155DN HL5440D HL5450DN HL5470DW HL5470DWT HL6180DW HL6180DWT MFC8510DN MFC8710DW MFC8810DW MFC8910DW MFC8950DW MFC8950DWT Ref. TN-780 TN780 TN-750 TN750 TN-720 TN720 TN3392 TN-3392 BROTHER DCP8112DN DCP8152DN DCP8157DN HL5452DN HL5472DW HL5472DWT HL6182DW HL6182DWT MFC8512DN MFC8712DW MFC8912DW MFC8950DW MFC8952DW MFC8952DWT Ref. CSPRINTER TN750 TN750 TN3382 TN3382 marca CHINAMATTE',
      price: 61.90,
      quantity: 0
    }
  ]);

  updateQuantity(code: string, quantity: number): void {
    this.products.update(products =>
      products.map(p => (p.code === code ? { ...p, quantity } : p))
    );
  }

  clearCart(): void {
    this.products.update(products =>
      products.map(p => ({ ...p, quantity: 0 }))
    );
  }
}
