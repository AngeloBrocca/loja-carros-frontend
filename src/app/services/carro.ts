import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Carro } from '../models/carro';

@Injectable({
  providedIn: 'root'
})
export class CarroService {

  private apiUrl = 'http://localhost:8080/carros';

  constructor(private http: HttpClient) {}

  listar(): Observable<Carro[]> {
    return this.http.get<Carro[]>(this.apiUrl);
  }

  buscarPorPlaca(placa: string): Observable<Carro> {
    return this.http.get<Carro>(`${this.apiUrl}/${placa}`);
  }

  cadastrar(carro: Carro): Observable<Carro> {
    return this.http.post<Carro>(this.apiUrl, carro);
  }

  atualizar(placa: string, carro: Carro): Observable<Carro> {
    return this.http.put<Carro>(`${this.apiUrl}/${placa}`, carro);
  }

  deletar(placa: string): Observable<void> {
    const url = `${this.apiUrl}/${encodeURIComponent(placa)}`;
    return this.http.delete<void>(url);
  }
}