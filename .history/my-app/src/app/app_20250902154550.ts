import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent implements OnInit {
  product_items: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.api();
  }

  api() {
    this.http.get<any[]>('http://localhost:4088/users').subscribe({
      next: (data) => {
        this.product_items = data;
        console.log('Products loaded:', data);
      },
      error: (err) => {
        console.error('API error:', err);
      },
    });
  }
}
