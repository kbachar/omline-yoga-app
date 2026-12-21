import { Component, input, signal } from '@angular/core';
import { VideoPlayer } from '../video-player-component/video-player';
import { YogaClassData } from '../yoga-class-data';

@Component({
  selector: 'app-mobile-yoga-class-component',
  templateUrl: './mobile-yoga-class-component.html',
  styleUrl: './mobile-yoga-class-component.css',
  imports: [VideoPlayer],
})
export class MobileYogaClassComponent {
  readonly yogaClass = input<YogaClassData>();
  startVideo = signal(false);

  protected play(yogaClass: YogaClassData): void {
    this.startVideo.set(true)
  }

  
}
