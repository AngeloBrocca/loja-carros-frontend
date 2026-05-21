import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CarroService } from '../../services/carro';

@Component({
  selector: 'app-editar-carro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './editar-carro.html',
  styleUrls: ['./editar-carro.css']
})
export class EditarCarroComponent implements OnInit {

  placa!: string;

  formulario!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private carroService: CarroService
  ) {}

  ngOnInit(): void {
    // Inicializa o formulário antes de aplicar valores
    this.formulario = this.fb.group({
      placa: [''],
      marca: [''],
      modelo: [''],
      ano: [null],
      preco: [null],
      cor: [''],
      quilometragem: [null]
    });

    const placa = this.route.snapshot.paramMap.get('placa') ?? '';
    this.placa = placa;

    if (this.placa) {
      this.carroService.buscarPorPlaca(this.placa)
        .subscribe({
          next: (carro) => {
            this.formulario.patchValue(carro);
          },
          error: (err) => {
            console.error('Erro ao carregar carro para edição:', err);
          }
        });
    } else {
      console.warn('Parâmetro placa não encontrado na rota.');
    }
  }

  atualizar(): void {

    this.carroService.atualizar(
      this.placa,
      this.formulario.value as any
    ).subscribe({
      next: () => {
        this.router.navigate(['/']);
      }
    });
  }
}