import { HttpClient } from '@angular/common/http';
import { Component, Inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent {
  product_items: any[] = [];
  http = Inject(HttpClient);

  ngOnInit() {
    this.api();
  }

  api() {
    this.http.get<any[]>('http://localhost:4088/users').subscribe({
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
