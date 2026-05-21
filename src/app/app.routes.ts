import { Routes } from '@angular/router';

import { ListarCarrosComponent } from './pages/listar-carros/listar-carros';
import { CadastrarCarroComponent } from './pages/cadastrar-carro/cadastrar-carro';
import { EditarCarroComponent } from './pages/editar-carro/editar-carro';

export const routes: Routes = [

  {
    path: '',
    component: ListarCarrosComponent
  },

  {
    path: 'cadastrar',
    component: CadastrarCarroComponent
  },

  {
    path: 'editar/:placa',
    component: EditarCarroComponent
  }

];