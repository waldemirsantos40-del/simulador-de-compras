import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Product {
  code: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
}

@Component({
  selector: 'app-calculator',
  templateUrl: './calculator.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class CalculatorComponent {
  products = signal<Product[]>([
    {
      code: 'TN-360-GEN',
      name: 'CARTUCHO TONER DCP7040 HL2140',
      description: 'Toner compatível para Brother DCP7040, HL2140, HL2170W, MFC7440N, MFC7840W. Ref. TN360. 2.600 pág.',
      price: 47.14,
      quantity: 0
    },
    {
      code: 'TN115C-GEN',
      name: 'CARTUCHO TONER HL4040 CYAN',
      description: 'Toner CYAN compatível para Brother DCP9040, HL4040CN, MFC9440CN. Ref. TN-115C.',
      price: 30.07,
      quantity: 0
    },
    {
      code: 'TN115K-GEN',
      name: 'CARTUCHO TONER HL4040 BLACK',
      description: 'Toner BLACK compatível para Brother DCP9040, HL4040CN, MFC9440CN. Ref. TN-115BK.',
      price: 30.07,
      quantity: 0
    },
    {
      code: 'TN221K-THR',
      name: 'CARTUCHO TONER PRETO BROTHER HL3140',
      description: 'Toner PRETO para uso em Brother HL3140CW, HL3170CDW, MFC-9130CW. Ref. TN221K. 2.500 pág.',
      price: 40.00,
      quantity: 0
    },
    {
      code: 'TN221M-THR',
      name: 'CARTUCHO TONER MAGENTA BROTHER HL3140',
      description: 'Toner MAGENTA para uso em Brother HL3140CW, HL3170CDW, MFC9130CW. Ref. TN221M. 1.400 pág.',
      price: 40.00,
      quantity: 0
    },
    {
      code: 'TN221Y-THR',
      name: 'CARTUCHO TONER YELLOW BROTHER HL3140',
      description: 'Toner YELLOW para uso em Brother HL3140CW, HL3170CDW, MFC9130CW. Ref. TN221Y. 1.400 pág.',
      price: 40.00,
      quantity: 0
    }
  ]);

  cartItems = computed(() => this.products().filter(p => p.quantity > 0));
  total = computed(() => this.cartItems().reduce((sum, item) => sum + (item.quantity * item.price), 0));

  updateQuantity(code: string, quantity: number | null): void {
    const newQuantity = quantity === null || quantity < 0 ? 0 : quantity;
    this.products.update(products =>
      products.map(p => (p.code === code ? { ...p, quantity: newQuantity } : p))
    );
  }

  clearCart(): void {
    this.products.update(products =>
      products.map(p => ({ ...p, quantity: 0 }))
    );
  }
}
