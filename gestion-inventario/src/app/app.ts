import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from './services/product';
import { Product } from './model/product/product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  providers: [ProductService],
})
export class App {
  productos: Product[] = [];
  nombre = '';
  cantidad = 0;
  precio = 0;

  constructor(private productService: ProductService) {
    this.productos = this.productService.obtenerProductos();
  }

  agregarProducto(): void {
    if (!this.nombre || this.cantidad <= 0 || this.precio <= 0) return;
    const nuevo = new Product(this.nombre, this.cantidad, this.precio);
    this.productService.agregarProducto(nuevo);
    this.nombre = '';
    this.cantidad = 0;
    this.precio = 0;
  } 
}
