import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { CartService, Product } from './cart.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
cart$:any
  totalCount$ :any
  totalPrice$:any
  constructor(private cartServive:CartService){

  }

  ngOnInit():void{
    this.cart$= this.cartServive.cart$;
    this.totalCount$  = this.cartServive.totalCount
    this.totalPrice$ = this.cartServive.totalPrice
  }

  addSampleProduct(){
    const product: Product = {
      id: Math.floor(Math.random() * 1000),
      name: 'Sample Product',
      price: Math.floor(Math.random() * 500) + 50
    };
    this.cartServive.addProduct(product);
  }

  removeProduct(id: number) {
    this.cartServive.deleteProduct(id);
  }
}
