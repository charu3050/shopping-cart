import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cartSubject = new BehaviorSubject<Product[]>([]);
  cart$ = this.cartSubject.asObservable();

  addProduct(product: Product) {
    const currentValue = this.cartSubject.getValue();
    this.cartSubject.next([...currentValue, product]);
  }

  deleteProduct(index: number) {
    const currentValue = this.cartSubject.getValue();
    const filteredData = currentValue.filter((val) => val.id !== index);
    // this.cartSubject.next(currentValue.filter(p => p.id !== index));
    this.cartSubject.next(filteredData);
  }

  get totalCount() {
    return this.cart$.pipe(map((items) => items.length));
  }

  get totalPrice() {
    return this.cart$.pipe(
      map((items) => items.reduce((acc, item) => acc + item.price, 0))
    );
  }
}
