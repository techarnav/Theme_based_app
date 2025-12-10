import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ThemeService } from '../../core/theme.service';

@Component({
  selector: 'header-app',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderApp {
  constructor(private themeService: ThemeService) {
    this.themeService.loadTheme();
  }

  setTheme(theme: string) {
    if (theme === 'light-theme' || theme === 'dark-theme' || theme === 'custom-theme') {
      this.themeService.setTheme(theme);
    }
  }

  toggle() {
    this.themeService.toggle();
  }
}
