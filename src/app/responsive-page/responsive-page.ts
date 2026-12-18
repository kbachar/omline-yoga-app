import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { HomePageComponent } from '../home-page-component/home-page-component';
import { MobileHomePageComponent } from '../mobile/mobile-home-page-component/mobile-home-page-component';
import { MobileYogaPageComponent } from '../mobile/mobile-yoga-page-component/mobile-yoga-page-component';
import { ClassesPageComponent } from '../classes-page-component/classes-page.component';

@Component({
  selector: 'app-responsive-page',
  imports: [HomePageComponent, MobileHomePageComponent, MobileYogaPageComponent, ClassesPageComponent],
  templateUrl: './responsive-page.html',
  styleUrl: './responsive-page.css',
})
export class ResponsivePage {
  private readonly media = window.matchMedia('(max-width: 650px)');
  protected readonly isMobile = signal(this.media.matches);
  readonly page = input.required<'home' | 'classes'>();
  
  constructor() {
    console.log('Viewport width:', window.innerWidth);

    const onChange = (event: MediaQueryListEvent) =>
      this.isMobile.set(event.matches);

    this.media.addEventListener('change', onChange);
    inject(DestroyRef).onDestroy(() =>
      this.media.removeEventListener('change', onChange)
    );
  }
}