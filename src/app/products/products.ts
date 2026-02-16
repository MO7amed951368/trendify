import { Component, inject, OnInit } from '@angular/core';
import { Prod } from '../prod';
import { Iproduct } from '../iproduct';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  private readonly product = inject(Prod);
  products: Iproduct[] = [];

  ngOnInit(): void {
    this.getProductsData();
  }
  getProductsData() {
    this.product.getAllProducts().subscribe({
      next: (response) => {
        this.products = response;
        console.log(response);
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      },
    });
  }
}
