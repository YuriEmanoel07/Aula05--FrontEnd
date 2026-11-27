import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Produtos } from '../../../services/produtos'; // confirme o nome da classe exportada em services/produtos.ts
import { IProduto } from '../../../model/IProduto.model';

@Component({
  selector: 'app-cadastrar-produto',
  standalone: false,
  styleUrl: './cadastrar-produto.css',
  templateUrl: './cadastrar-produto.html',
})
export class CadastrarProduto {
  nome: string = '';
  validade: string = '';
  precoProduto: number = 0;

  constructor(
    private produtosService: Produtos,
    private router: Router
  ) {}

  salvarProduto(): void {
    const produto: IProduto = {
      nome: this.nome,
      validade: new Date(this.validade),
      precoProduto  : this.precoProduto // mapeia precoProduto do formulário para preco do model
    };

    this.produtosService.cadastrar(produto).subscribe({
      next: (retorno) => {
        alert('Salvo com sucesso!');
        this.router.navigate(['/produtos']);
      },
      error: (erro) => {
        console.error('Erro ao cadastrar:', erro);
      }
    });
  }
}