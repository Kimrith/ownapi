import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent {
  product_items: any[] = [];

  http = inject(HttpClient);

  ngOnInit() {
    this.api();
  }

  api() {
    this.http.get<any[]>('https://dummyjson.com/products').subscribe({
      next: (data) => {
        this.product_items = products;
        console.log('Products:', data);
      },
      error: (err) => {
        console.error('API error:', err);
      },
    });
  }
}
