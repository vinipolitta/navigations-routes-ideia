import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavigationRoutesService } from '../../service/navigationRoutes.service';

@Component({
  selector: 'app-home',
  imports: [],
  template: `<h2>MFE de Cadastro</h2>
    <p>Aqui você realiza um cadastro...</p>
    <button (click)="irParaDocumentos()">Ir para Meus Documentos</button>`,
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  constructor(private navegacaoService: NavigationRoutesService) {}

  irParaDocumentos(): void {
    const idContrato = '12345'; // Exemplo de ID do contrato

    // Comentário: Chama o serviço para navegar para a nova rota.
    this.navegacaoService.navegar('/mfe-minhas/boletos', {
      id_contrato: idContrato,
    });
  }
}
