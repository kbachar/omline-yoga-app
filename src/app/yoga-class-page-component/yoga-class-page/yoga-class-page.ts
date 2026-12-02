import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of, switchMap } from 'rxjs';
import { YogaClassesService } from '../../services/yoga-classes-service';
import { YogaClassData } from '../../shared/yoga-class-data';
import { AsyncPipe } from '@angular/common';
import { MainHeader } from '../../shared/main-header-component/main-header/main-header';
import { ClassesNavbar } from '../../shared/classes-navbar-component/classes-navbar/classes-navbar';
import { YogaClass } from '../../shared/yoga-class-component/yoga-class/yoga-class';
import { VideoPlayer } from '../../shared/video-player-component/video-player/video-player';

@Component({
  selector: 'app-yoga-class-page',
  imports: [AsyncPipe, MainHeader, ClassesNavbar, YogaClass, VideoPlayer],
  templateUrl: './yoga-class-page.html',
  styleUrl: './yoga-class-page.css',
})
export class YogaClassPage implements OnInit {
  private yogaService = inject(YogaClassesService);
  private readonly route = inject(ActivatedRoute);
  yogaClass$!: Observable<YogaClassData | undefined>;
  backPage: string | null = null;
  private readonly router = inject(Router);

   ngOnInit(): void {
      this.backPage = this.route.snapshot.queryParamMap.get('backPage');
      this.yogaClass$ = this.route.paramMap.pipe(
        switchMap((params) => {
          const classId = params.get('classID');
          return classId ? this.yogaService.getClassByID(classId) : of(undefined);
        })
      );
  }  

  back() {
    if (this.backPage == 'hatha' || this.backPage == 'vinyasa' || this.backPage == 'ashtanga' || this.backPage == 'all')
      this.router.navigate([`classes/${this.backPage}`]);
    else 
      this.router.navigate([`teacher-page/${this.backPage}`]);
  }
}
