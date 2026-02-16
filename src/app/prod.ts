import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Prod {
  private readonly httpClient = inject(HttpClient);
  getAllProducts(): Observable<any> {
    return this.httpClient.get('https://fakestoreapi.com/products');
  }
}
