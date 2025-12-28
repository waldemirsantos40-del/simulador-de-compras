import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from './product.service';

@Component({
  selector: 'app-calculator',
  templateUrl: './calculator.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class CalculatorComponent {
  private productService = inject(ProductService);

  products = this.productService.products;

  cartItems = computed(() => this.products().filter(p => p.quantity > 0 && p.price > 0));
  total = computed(() => this.cartItems().reduce((sum, item) => sum + (item.quantity * item.price), 0));

  updateQuantity(code: string, quantity: number | null): void {
    const newQuantity = quantity === null || quantity < 0 ? 0 : quantity;
    this.productService.updateQuantity(code, newQuantity);
  }

  clearCart(): void {
    this.productService.clearCart();
  }
}
