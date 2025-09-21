import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { NavigationRoutesService } from './service/navigationRoutes.service';

@Component({
  selector: 'app-root',
  imports: [RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('navigations-routes-ideia');

  constructor(private navegacaoService: NavigationRoutesService) {}


}
