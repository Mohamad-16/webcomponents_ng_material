import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemingService {

  constructor() { }

  loadTheme(themeName: string): void {
    const styleId = `theme-${themeName}`;
    let themeStyle = document.getElementById(styleId) as HTMLLinkElement;

    if (!themeStyle) {
      themeStyle = document.createElement('link') as HTMLLinkElement;
      themeStyle.id = styleId;
      // themeStyle.rel = 'stylesheet';
      themeStyle.href = `@import '~@angular/material/prebuilt-themes/${themeName}.css'`;
      document.head.appendChild(themeStyle);
    }
  
  }
}
