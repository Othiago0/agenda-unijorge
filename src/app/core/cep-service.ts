import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

// O que a tela usa
export interface Endereco {
  rua: string;
  bairro: string;
  cidade: string;
  uf: string;
}

// O que o ViaCEP devolve (o DTO)
interface ViaCepDTO {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean | string;
}

@Injectable({ providedIn: 'root' })
export class CepService {
  private http = inject(HttpClient);

  buscar(cep: string): Observable<Endereco | null> {
    const digitos = cep.replace(/\D/g, ''); // tira o traço

    return this.http.get<ViaCepDTO>(`https://viacep.com.br/ws/${digitos}/json/`).pipe(
      map(dto =>
        dto.erro
          ? null // CEP não existe: o ViaCEP responde 200 com { erro: "true" }
          : { rua: dto.logradouro, bairro: dto.bairro, cidade: dto.localidade, uf: dto.uf }
      )
    );
  }
}
