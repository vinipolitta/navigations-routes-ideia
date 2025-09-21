import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavigationRoutesService } from '../../service/navigationRoutes.service';

@Component({
  selector: 'app-teste',
  imports: [],
  template: `<p>TESTE works!</p>
  <button (click)="voltar()">
  >Voltar</button>
  <button (click)="ir()">>ir</button>
  `,
  styleUrl: './TESTE.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TESTEComponent {
  constructor(private navegacaoService: NavigationRoutesService) {}

  voltar(): void {
    // Comentário: Salva a rota atual antes de voltar
    this.navegacaoService.voltar();
  }

  ir(): void {
    // Comentário: Salva a rota atual antes de voltar
    this.navegacaoService.navegar('/mfe-documentos/meus-documentos');
  }
}
