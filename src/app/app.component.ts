import { AfterViewInit, Component, ViewEncapsulation } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { InicioComponent } from './components/inicio/inicio.component';
import { SobreComponent } from './components/sobre/sobre.component';
import { TecnologiasComponent } from './components/tecnologias/tecnologias.component';
import { ExperienciaComponent } from './components/experiencia/experiencia.component';
import { ProjetosComponent } from './components/projetos/projetos.component';
import { CertificacoesComponent } from './components/certificacoes/certificacoes.component';
import { ContatoComponent } from './components/contato/contato.component';
import { initPortfolio } from './motion';
import { initScene } from './scene';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    InicioComponent,
    SobreComponent,
    TecnologiasComponent,
    ExperienciaComponent,
    ProjetosComponent,
    CertificacoesComponent,
    ContatoComponent,
  ],
  templateUrl: './app.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class AppComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    initScene();
    initPortfolio();
  }
}
