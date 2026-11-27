import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { catchError, EMPTY, map, Observable } from 'rxjs';
import { IProduto } from '../model/IProduto.model';
import { ToastrService } from 'ngx-toastr';

@Service()
export class Produtos {
    private URL: string = 'http://localhost:3000/produtos';

    private http = inject(HttpClient);
    toastr = inject(ToastrService);

    //constructor (private http: HttpClient) {}

    buscarTodos(): Observable<IProduto[]>{
        return this.http.get<IProduto[]>(this.URL).pipe(
            map(retorno => retorno),
            catchError(erro => this.exibirErro(erro))
        );
    }

    cadastrar(produto: IProduto): Observable<IProduto> {
        return this.http.post<IProduto>(this.URL, produto).pipe(
            map(retorno => retorno),
            catchError(erro => this.exibirErro(erro))
        );
    }

    exibirErro(e: any): Observable<any>{
        this.exibirMensagem('Erro!!!', 'Não foi possivel realizar a operação', 'toast-error');
        return EMPTY;
    }

    exibirMensagem (titulo: string, mensagem: string, tipo: string):void{
        this.toastr.show(mensagem, titulo, {closeButton:true, progressBar: true}, tipo);
    }
    buscarPorId(id: number): Observable<IProduto> {
        return this.http.get<IProduto>(`${this.URL}/${id}`).pipe(
            map(retorno => retorno),
            catchError(erro => this.exibirErro(erro))
        );
    }

    atualizar(produto: IProduto): Observable<IProduto> {
        return this.http.put<IProduto>(`${this.URL}/${produto.id}`, produto).pipe(
            map(retorno => retorno),
            catchError(erro => this.exibirErro(erro))
        );
    }

    excluir(id: number): Observable<any> {
        return this.http.delete<any>(`${this.URL}/${id}`).pipe(
            map(retorno => retorno),
            catchError(erro => this.exibirErro(erro))
        );
    }
}
