import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CarroService } from '../../services/carro';

@Component({
  selector: 'app-cadastrar-carro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cadastrar-carro.html',
  styleUrls: ['./cadastrar-carro.css']
})
export class CadastrarCarroComponent {

  formulario: any;

  constructor(
    private fb: FormBuilder,
    private carroService: CarroService,
    private router: Router
  ) {
    this.formulario = this.fb.group({
      placa: ['', Validators.required],
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      ano: [0, Validators.required],
      preco: [0, Validators.required],
      cor: [''],
      quilometragem: [0]
    });
  }

  salvar(): void {

    if (this.formulario.invalid) {
      return;
    }

    this.carroService.cadastrar(this.formulario.value as any)
      .subscribe({
        next: () => {
          this.router.navigate(['/']);
        }
      });
  }
}