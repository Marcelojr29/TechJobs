import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SidebarService {
  private _isCollapsed = signal(false);

  // Read-only signal para componentes consumirem
  readonly isCollapsed = this._isCollapsed.asReadonly();

  toggle(): void {
    this._isCollapsed.update(value => !value);
  }

  collapse(): void {
    this._isCollapsed.set(true);
  }

  expand(): void {
    this._isCollapsed.set(false);
  }

  setCollapsed(value: boolean): void {
    this._isCollapsed.set(value);
  }
}
