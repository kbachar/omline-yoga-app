import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { YogaClassesService } from '../../services/yoga-classes-service';
import { map, switchMap } from 'rxjs';
import { MobileYogaClassComponent } from '../../shared/mobile-yoga-class-component/mobile-yoga-class-component';
import { MobileClassHeader } from '../../shared/mobile-class-header/mobile-class-header';
import { MobileHeaderComponent } from '../../shared/mobile-header-component/mobile-header-component';

@Component({
  selector: 'app-mobile-yoga-page-component',
  imports: [AsyncPipe, MobileYogaClassComponent, MobileClassHeader, MobileHeaderComponent],
  templateUrl: './mobile-yoga-page-component.html',
  styleUrl: './mobile-yoga-page-component.css',
})
export class MobileYogaPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly yogaService = inject(YogaClassesService);
  private readonly yogaStyle$ = this.route.paramMap.pipe(
    map(params => params.get('id') ?? '')
  );
  readonly yogaStyleDescription = toSignal(
    this.yogaStyle$.pipe(
      switchMap(yogaStyle => this.yogaService.getMobileYogaStyle(yogaStyle))
    ),
    { requireSync: true }
  );
  readonly yogaClasses$ = this.yogaStyle$.pipe(
    switchMap(yogaStyle => this.yogaService.getFilteredClasses(yogaStyle, null))
  );
}
