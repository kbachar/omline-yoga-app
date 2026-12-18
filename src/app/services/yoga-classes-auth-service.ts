import { inject, Injectable } from '@angular/core';
import { Auth } from '@angular/fire/auth';

@Injectable({ providedIn: 'root' })
export class YogaClassesAuthService {
  private readonly auth = inject(Auth);

  getUserID(): string {
    return this.auth.currentUser?.uid ?? '';
  }
}
