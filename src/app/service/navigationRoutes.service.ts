import { Injectable, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

// Chave para armazenar o histórico de rotas no localStorage
const HISTORY_KEY = 'ROTAS_MFE';

@Injectable({
  providedIn: 'root',
})
export class NavigationRoutesService {
  private historico: string[] = [];

  constructor(private router: Router) {
    this.iniciarHistorico();
  }

  private iniciarHistorico(): void {
    const savedHistory = localStorage.getItem(HISTORY_KEY);
    if (savedHistory) {
      this.historico = JSON.parse(savedHistory);
    }
  }

  private salvarHistorico(): void {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(this.historico));
    } catch (e) {
      console.error('Erro ao salvar histórico no localStorage', e);
    }
  }

  public voltar(): void {
    // Comentário: Remove a rota atual do histórico.
    // Garante que o histórico reflita o estado ANTES da ação de voltar.

    // this.salvarHistorico();

    if (this.historico.length > 0) {
      const rotaAnterior = this.historico[this.historico.length - 1];
      this.router.navigateByUrl(rotaAnterior);
      this.historico.pop();
      this.salvarHistorico();
    } else {
      // Se não houver histórico, vai para a rota padrão
      this.router.navigateByUrl('/home');
      this.historico.pop();
      this.salvarHistorico();
    }
  }

  public navegar(url: string, queryParams?: any): void {
    // Comentário: Obtém a URL atual sem os queryParams para salvar
    const rotaAtualSemQuery = this.router.url.split('?')[0];

    // Comentário: Adiciona a rota atual ao histórico, se for diferente da última
    const ultimaRota = this.historico[this.historico.length - 1];
    if (ultimaRota !== rotaAtualSemQuery) {
      this.historico.push(rotaAtualSemQuery);
      this.salvarHistorico();
    }

    // Comentário: Navega para a nova rota, passando os queryParams
    this.router.navigate([url], { queryParams });
  }

  public getHistorico(): string[] {
    return this.historico;
  }
}
