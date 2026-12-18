import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';
import { map, Observable } from 'rxjs';
import { YogaClassesService } from '../../services/yoga-classes-service';
import { MobileHeaderComponent } from '../../shared/mobile-header-component/mobile-header-component';
import { MainNavCardComponent } from '../../shared/main-nav-card-component/main-nav-card-component';
import { MobileYogaStyleDescription } from '../../shared/models/mobile-yoga-style-description';

@Component({
  selector: 'app-mobile-home-page-component',
  imports: [AsyncPipe, MobileHeaderComponent, MainNavCardComponent],
  templateUrl: './mobile-home-page-component.html',
  styleUrl: './mobile-home-page-component.css',
})
export class MobileHomePageComponent implements OnInit {
  private readonly yogaService = inject(YogaClassesService);
  private readonly router = inject(Router);
  protected yogaStyles$!: Observable<MobileYogaStyleDescription[]>;
  private readonly yogaStyleOrder = ['all', 'hatha', 'vinyasa', 'ashtanga', 'beyond'];

  ngOnInit(): void {
    this.yogaStyles$ = this.yogaService.getMobileYogaStyles().pipe(
      map(styles =>
        this.yogaStyleOrder.flatMap(id =>
          styles.filter(style => style.id === id)
        )
      )
    );
  }

  activateRoute(yogaStyleId: string): void {
    void this.router.navigate(['/classes', yogaStyleId]);
  }
}
