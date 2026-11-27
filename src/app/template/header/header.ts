import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Produtos } from '../../services/produtos';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(
    private router: Router,
    private produtosService: Produtos
  ) {}

  sair(): void {
    this.produtosService.exibirMensagem(
      'SISTEMA',
      'Você saiu do sistema!',
      'toast-info'
    );
    this.router.navigate(['/']);
  }
}