import { Component, OnInit } from '@angular/core';
import { ICaterogy } from '../../models/icaterogy';
import { IProduct } from '../../models/iproduct';
import { FormsModule } from '@angular/forms';
import { ProductCard } from '../product-card/product-card';
import { productService } from '../../services/product';

@Component({
  selector: 'app-task-list',
  imports: [FormsModule, ProductCard],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {
  categories?: ICaterogy[];
  products?: IProduct[];
  filteredProducts: IProduct[] = [];
  selectedCategory: string = 'all';
  cdr: any;

  constructor(private _productService: productService) {}

  ngOnInit() {
    this._productService.getAllProducts().subscribe((data: IProduct[]) => {
      this.products = data;
      this.filter();
      this.cdr.detectChanges(); // 🔥 IMPORTANT FIX
    });
  }
  filter() {
    console.log('filter');
    // 1. Safety check
    if (!this.products || this.products.length === 0) {
      this.filteredProducts = [];
      return;
    }

    // 2. Filter logic
    if (this.selectedCategory === 'all') {
      console.log('all');
      // Use spread to create a new reference
      this.filteredProducts = [...this.products];
      console.log(this.filteredProducts);
    } else {
      const categoryIdNum = Number(this.selectedCategory);
      this.filteredProducts = this.products.filter((p) => p.categoryId === categoryIdNum);
    }
  }

  buyProduct(id: number) {
    const product = this.products?.find((p) => p.id === id);
    if (product && product.quantity > 0) {
      product.quantity -= 1;
      this._productService.buy(id, product.quantity).subscribe();
    }
  }

  deleteProduct(id: number) {
    this._productService.deleteProduct(id).subscribe(() => this.filter());
  }

  viewProduct(arg0: any) {
    throw new Error('Method not implemented.');
  }
}
