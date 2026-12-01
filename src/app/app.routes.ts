import { Routes } from '@angular/router';
import { Pessoa } from './pessoa/pessoa';
import { Home } from './home/home';
import { NaoEncontrada } from './nao-encontrada/nao-encontrada';
import { Evento } from './evento/evento';
import { Participante } from './participante/participante';
import { Entrar } from './entrar/entrar';
import { Perfil } from './perfil/perfil';
import { FichaPessoa } from './pessoa/ficha-pessoa/ficha-pessoa';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'home',
        pathMatch:'full'
    },
    {
        path:'pessoa',
        component: Pessoa
    },
    {
        path:'ficha',
        component: FichaPessoa
    },
    {
        path:'evento',
        component: Evento
    },
    {
        path:'participante',
        component: Participante
    },
    {
        path:'entrar',
        component: Entrar
    },
    {
        path:'perfil',
        component: Perfil
    },
    {
        path:'home',
        component: Home
    },
    {
        path:'**',
        component: NaoEncontrada
    }
];
