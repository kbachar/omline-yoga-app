import { Component, input } from '@angular/core';
import { MobileYogaStyleDescription } from '../models/mobile-yoga-style-description';

@Component({
  selector: 'app-mobile-class-header',
  imports: [],
  templateUrl: './mobile-class-header.html',
  styleUrl: './mobile-class-header.css',
})
export class MobileClassHeader {
  readonly yogaStyleDescription = input.required<MobileYogaStyleDescription>();
}
