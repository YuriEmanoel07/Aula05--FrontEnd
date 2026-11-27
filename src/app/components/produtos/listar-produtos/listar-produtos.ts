import { IProduto } from '../../../model/IProduto.model';
import { ChangeDetectorRef, Component } from '@angular/core';

import{Produtos} from '../../../services/produtos';


@Component({
  selector: 'app-listar-produtos',
  standalone: false,
  styleUrl: './listar-produtos.css',
  templateUrl: './listar-produtos.html',
})
export class ListarProdutos {
  listaProdutos: IProduto[] = []

  constructor(private produtosService: Produtos, private cd: ChangeDetectorRef){
    this.carregarProdutos();
  }

  carregarProdutos(): void{
    this.produtosService.buscarTodos().subscribe(retorno => {
    this.listaProdutos = retorno;
    // Força a detecção de mudanças após atualizar a lista 
    this.cd.detectChanges();
    })
  }
  deletar(produto: IProduto): void {
  this.produtosService.excluir(produto.id!).subscribe(() => {
    this.produtosService.exibirMensagem(
      'SISTEMA',
      `${produto.nome} foi excluído com sucesso!`,
      'toast-error'
    );
    this.carregarProdutos(); // substitua pelo nome do método que carrega a lista no seu ngOnInit
  });
}
}
