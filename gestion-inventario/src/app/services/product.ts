import { Injectable } from '@angular/core';
import { Product } from '../model/product/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private productos: Product[] = [
  ];

  obtenerProductos(): Product[] {
    return this.productos;
  }

  agregarProducto(producto: Product): void {
    this.productos.push(producto);
  }
}
