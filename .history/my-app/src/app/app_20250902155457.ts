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

  // ✅ correct way to inject HttpClient
  private http = inject(HttpClient);

  ngOnInit() {
    this.api();
  }

  api() {
    this.http.get<any[]>('https://sv-gen-api.bczin2zin2takeo.us/api/product').subscribe({
      next: (data) => {
        this.product_items = data;
        console.log('Products:', data);
      },
      error: (err) => {
        console.error('API error:', err);
      },
    });
  }
}
