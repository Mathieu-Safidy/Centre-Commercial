import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TestService {
  private apiUrl = 'http://localhost:3000/tests';
  private http = inject(HttpClient); 
  // constructor(private http: HttpClient) {}

  getTests() {
    console.log("Appel");
    
    return firstValueFrom(this.http.get<any[]>(this.apiUrl));
  }

}
