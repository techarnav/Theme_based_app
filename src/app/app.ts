import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HeaderApp } from './shared/header/header';
import { FooterApp } from './shared/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderApp,
    FooterApp,
    RouterModule
  ],
  template: `
    <header-app></header-app>
    <router-outlet></router-outlet>
    <footer-app></footer-app>
  `,
})
export class App {}
