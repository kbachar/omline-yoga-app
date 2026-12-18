import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { YogaClassesService } from '../../services/yoga-classes-service';
import { map, switchMap } from 'rxjs';
import { MobileYogaClassComponent } from '../../shared/mobile-yoga-class-component/mobile-yoga-class-component';
import { MobileHeaderComponent } from '../../shared/mobile-header-component/mobile-header-component';

@Component({
  selector: 'app-mobile-yoga-page-component',
  imports: [AsyncPipe, MobileYogaClassComponent, MobileHeaderComponent],
  templateUrl: './mobile-yoga-page-component.html',
  styleUrl: './mobile-yoga-page-component.css',
})
export class MobileYogaPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly yogaService = inject(YogaClassesService);
  readonly yogaClasses$ = this.route.paramMap.pipe(
    map(params => params.get('id') ?? ''),
    switchMap(yogaStyle => this.yogaService.getFilteredClasses(yogaStyle, null))
  );
}
