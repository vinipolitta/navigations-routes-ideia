import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavigationRoutesService } from '../../service/navigationRoutes.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mfe-boletos',
  imports: [],
  template: `<p>mfe-boletos works!</p>
    <button (click)="voltar()">Voltar</button>`,
  styleUrl: './mfe-boletos.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MfeBoletosComponent {
  constructor(
    private navegacaoService: NavigationRoutesService,
    private router: Router
  ) {}

  voltar(): void {
    this.navegacaoService.voltar();
    // this.router.navigate(['/mfe-documentos/meus-documentos']);
    // this.navegacaoService.navegar('/mfe-cadastro/cadastrar');
  }
}
