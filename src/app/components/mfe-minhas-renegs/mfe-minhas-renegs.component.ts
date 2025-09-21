import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavigationRoutesService } from '../../service/navigationRoutes.service';

@Component({
  selector: 'app-mfe-minhas-renegs',
  imports: [],
  template: `<p>mfe-minhas-renegs works!</p>`,
  styleUrl: './mfe-minhas-renegs.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MfeMinhasRenegsComponent {
  constructor(private navegacaoService: NavigationRoutesService) {}

  voltarParaAnterior(): void {
    // Comentário: Salva a rota atual antes de voltar
    this.navegacaoService.voltar();
  }
}
