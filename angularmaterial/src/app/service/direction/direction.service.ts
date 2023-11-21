import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DirectionService {

  constructor() { }


  private direction: 'rtl' | 'ltr' = 'ltr';

  getDirection(): 'rtl' | 'ltr' {
    return this.direction;
  }

  setDirection(direction: 'rtl' | 'ltr'): void {
    this.direction = direction;
  }
}
