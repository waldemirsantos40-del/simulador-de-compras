import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from './product.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class AboutComponent {
  private productService = inject(ProductService);
  products = this.productService.products;

  updateQuantity(code: string, quantity: number | null): void {
    const newQuantity = quantity === null || quantity < 0 ? 0 : quantity;
    this.productService.updateQuantity(code, newQuantity);
  }
}
