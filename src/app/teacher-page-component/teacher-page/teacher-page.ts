import { Component, inject, OnInit } from '@angular/core';
import { MainHeader } from '../../shared/main-header-component/main-header/main-header';
import { ClassesNavbar } from '../../shared/classes-navbar-component/classes-navbar/classes-navbar';
import { Observable, map, tap, switchMap, shareReplay } from 'rxjs';
import { YogaTeacher } from '../../shared/yoga-teacher-data';
import { ActivatedRoute, Router } from '@angular/router';
import { YogaClassData } from '../../shared/models/yoga-class-data';
import { YogaClassesService } from '../../services/yoga-classes-service';
import { AsyncPipe } from '@angular/common';
import { MainFilter } from '../../shared/main-filter-component/main-filter/main-filter';
import { ClassesDisplay } from '../../shared/classes-display-component/classes-display/classes-display';
import { FilterChange } from '../../shared/filter-change-data';

@Component({
  selector: 'app-teacher-page',
  imports: [MainHeader, ClassesNavbar, AsyncPipe, MainFilter, ClassesDisplay],
  templateUrl: './teacher-page.html',
  styleUrl: './teacher-page.css',
})
export class TeacherPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private yogaService = inject(YogaClassesService);
  teacher$!: Observable<YogaTeacher>;
  classes$!: Observable<YogaClassData[]>;
  existingFilters = new Map<string, FilterChange[]>();
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.teacher$ = this.route.paramMap.pipe(
      map((params) => params.get('id') ?? undefined),
      switchMap((teacherId) => this.yogaService.getTeacher(teacherId)),
    );

    this.classes$ = this.teacher$.pipe(
      switchMap((teacher) => this.yogaService.getClassesByTeacherID(teacher.teacherID)),
    );
  }

  onFilterChange(filters: FilterChange[]) {
    console.log('hello')
    this.existingFilters = filters.reduce((groupedFilters, filter) => {
      const group = groupedFilters.get(filter.filter) ?? [];
      group.push(filter);
      groupedFilters.set(filter.filter, group);
      return groupedFilters;
    }, new Map<string, FilterChange[]>());

    this.classes$ = this.yogaService.getFilteredClasses("all", this.existingFilters);
  }

  async back() {
    this.router.navigate(['/our-teachers-page']);
  }
}
