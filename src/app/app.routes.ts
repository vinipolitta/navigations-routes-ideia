import { Routes } from '@angular/router';
import { MfeDocumentosComponent } from './components/mfe-documentos/mfe-documentos.component';
import { App } from './app';
import { MfeBoletosComponent } from './components/mfe-boletos/mfe-boletos.component';
import { HomeComponent } from './view/home/home.component';
import { TESTEComponent } from './components/TESTE/TESTE.component';

export const routes: Routes = [
  // Comentário: Rota para o componente de cadastro
  // { path: 'mfe-cadastro/cadastrar', component: CadastrarComponent },
  // Comentário: Rota para o componente de documentos, com queryParams
  { path: 'mfe-documentos/meus-documentos', component: MfeDocumentosComponent },
  { path: 'home', component: HomeComponent },
  // Comentário: Rota para o componente de renegociações
  { path: 'mfe-minhas/boletos', component: MfeBoletosComponent },
  { path: 'teste', component: TESTEComponent },
  // Comentário: Rota de redirecionamento padrão
  // { path: '', redirectTo: 'home', pathMatch: 'full' },
  // // Comentário: Tratar rotas não encontradas
  // { path: '**', redirectTo: 'home' }
];
