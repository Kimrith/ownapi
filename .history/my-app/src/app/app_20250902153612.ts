import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  product_items = [
    {
      id: 1,
      name: 'Stylish Headphones',
      price: 99,
      image: 'https://via.placeholder.com/300x200',
      description: 'High quality sound with noise cancellation 🎶',
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: 199,
      image: 'https://via.placeholder.com/300x200',
      description: 'Track your health and notifications ⌚',
    },
    {
      id: 3,
      name: 'Gaming Mouse',
      price: 59,
      image: 'https://via.placeholder.com/300x200',
      description: 'High precision mouse with RGB lighting 🎮',
    },
  ];
}
