import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { Carro } from '../../models/carro';
import { CarroService } from '../../services/carro';

@Component({
  selector: 'app-listar-carros',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listar-carros.html',
  styleUrls: ['./listar-carros.css']
})
export class ListarCarrosComponent implements OnInit {

  carros: Carro[] = [];

  constructor(private carroService: CarroService) {}

  ngOnInit(): void {
    this.carregarCarros();
  }

  carregarCarros(): void {

    this.carroService.listar().subscribe({
      next: (dados) => {
        console.log(dados);
        this.carros = dados;
      },
      error: (erro) => {
        console.error(erro);
      }
    });
  }

  trackByPlaca(index: number, carro: Carro): string {
    return carro.placa;
  }

  deletar(placa: string): void {

    this.carroService.deletar(placa).subscribe({
      next: () => {
        this.carregarCarros();
      },
      error: (erro) => {
        console.error('Erro ao excluir carro:', erro);
        console.error('Status:', erro.status, 'StatusText:', erro.statusText);
        console.error('Resposta do servidor:', erro.error);
        alert(`Falha ao excluir o carro (status ${erro.status}). Veja o console para detalhes.`);
      }
    });
  }
}