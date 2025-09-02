import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent implements OnInit {
  product_items: any[] = [];

  private http = inject(HttpClient);

  ngOnInit() {
    this.api();
  }

  api() {
    this.http.get<any>('https://dummyjson.com/products').subscribe({
      next: (data) => {
        this.product_items = data.products; // ✅ only take the products array
        console.log('Products:', this.product_items);
      },
      error: (err) => {
        console.error('API error:', err);
      },
    });
  }
}
