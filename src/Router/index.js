import {CreateRouter ,CreateWebHistory} from "vue-router";
//são usados para configurar e criar o roteador da aplicação
//importar as páginas:
import Home from "../pages/Home.Vue";
import Mensagem from "../pages/Mensagem.Vue";
import Perfil from "../pages/Perfil.Vue";
//criar um array de {Mostrando cada rota}
//path -> caminho, o endereço (precisamos escrever minúsculo)
//component -> componente, qual arquivo será exibido
// a página inicial terá o caminho com apenas o "/" 
const routes = [
    { path: '/', component: Home},
    {path: '/mensagem', component:Mensagem},
    {path: '/perfil', component:Perfil},
];

