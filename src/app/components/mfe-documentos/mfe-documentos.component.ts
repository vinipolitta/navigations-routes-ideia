import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { NavigationRoutesService } from '../../service/navigationRoutes.service';

@Component({
  selector: 'app-mfe-documentos',
  imports: [RouterModule],
  template: `<p>mfe-documentos works!</p>
  <button (click)="voltar()">Voltar</button>
  <button (click)="irParaBoletos()">ir para minhas boletos</button>
  `,
  styleUrl: './mfe-documentos.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MfeDocumentosComponent implements OnInit {
irParaBoletos() {
  this.navegacaoService.navegar('/mfe-minhas/boletos', { id_contrato: '1112321312' });
}
  idContrato: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private navegacaoService: NavigationRoutesService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.idContrato = params['id_contrato'] || null;
    });
  }

  voltar(): void {
    // Comentário: Salva a rota atual antes de voltar
    this.navegacaoService.voltar();


  }
}
