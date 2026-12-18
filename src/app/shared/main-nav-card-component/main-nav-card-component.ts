import { Component, input, output } from '@angular/core';
import { MobileYogaStyleDescription } from '../models/mobile-yoga-style-description';

@Component({
  selector: 'app-main-nav-card-component',
  imports: [],
  templateUrl: './main-nav-card-component.html',
  styleUrl: './main-nav-card-component.css',
})
export class MainNavCardComponent {
  readonly yogaStyle = input<MobileYogaStyleDescription>();
  readonly headerClick = output<void>();
}
