import { Injectable } from '@angular/core';

export type AppTheme = 'light-theme' | 'dark-theme' | 'custom-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private key = 'app-theme';

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof document !== 'undefined';
  }

  setTheme(theme: AppTheme) {
    if (this.isBrowser()) {
      document.body.classList.remove('light-theme', 'dark-theme', 'custom-theme');
      document.body.classList.add(theme);
      localStorage.setItem(this.key, theme);
    }
  }

  loadTheme() {
    if (!this.isBrowser()) return;

    const stored = localStorage.getItem(this.key);
    const theme: AppTheme =
      stored === 'light-theme' || stored === 'dark-theme' || stored === 'custom-theme'
        ? stored
        : 'light-theme';
    this.setTheme(theme);
  }

  toggle() {
    if (!this.isBrowser()) return;

    const stored = localStorage.getItem(this.key) as AppTheme | null;
    const current: AppTheme = stored || 'light-theme';

    if (current === 'light-theme') this.setTheme('dark-theme');
    else if (current === 'dark-theme') this.setTheme('custom-theme');
    else this.setTheme('light-theme');
  }
}
