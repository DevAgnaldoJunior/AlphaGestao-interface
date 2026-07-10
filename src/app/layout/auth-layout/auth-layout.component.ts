import {
  Component,
  OnDestroy,
  OnInit
} from '@angular/core';

import {
  RouterOutlet
} from '@angular/router';


interface CarouselImage {

  src: string;

  alt: string;

}


@Component({
  selector: 'app-auth-layout',

  standalone: true,

  imports: [
    RouterOutlet
  ],

  templateUrl:
    './auth-layout.component.html',

  styleUrl:
    './auth-layout.component.css'
})
export class AuthLayoutComponent
  implements OnInit, OnDestroy {

  imagens: CarouselImage[] = [

    {
      src: '/carrosel/images.jpg',

      alt: 'Organização financeira'
    },


    {
      src: '/carrosel/images2.jpg',

      alt: 'Planejamento financeiro'
    },


    {
      src: '/carrosel/images3.jpg',

      alt: 'Controle de gastos'
    }

  ];


  indiceAtual = 0;


  private intervaloId:
    ReturnType<typeof setInterval> | null = null;


  ngOnInit(): void {

    this.iniciarCarrossel();

  }


  ngOnDestroy(): void {

    this.pararCarrossel();

  }


  iniciarCarrossel(): void {

    this.pararCarrossel();


    this.intervaloId = setInterval(
      () => {

        this.proximaImagem();

      },
      3000
    );

  }


  pararCarrossel(): void {

    if (
      this.intervaloId !== null
    ) {

      clearInterval(
        this.intervaloId
      );


      this.intervaloId = null;

    }

  }


  proximaImagem(): void {

    this.indiceAtual =
      (
        this.indiceAtual + 1
      )
      %
      this.imagens.length;

  }


  selecionarImagem(
    indice: number
  ): void {

    this.indiceAtual =
      indice;


    this.iniciarCarrossel();

  }

}