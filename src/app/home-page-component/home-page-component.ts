import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { YogaClassesService } from '../services/yoga-classes-service';
import { YogaStyleDescription } from '../shared/yoga-style-description-data';
import { AsyncPipe } from '@angular/common';
import { MainHeader } from '../shared/main-header-component/main-header/main-header';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-home-page-component',
  imports: [AsyncPipe, MainHeader, RouterLink],
  templateUrl: './home-page-component.html',
  styleUrl: './home-page-component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent implements OnInit {
  private readonly router = inject(Router);
  private yogaService = inject(YogaClassesService);
  yogaStyles$!: Observable<YogaStyleDescription[]>;

  protected readonly hoveredStyleId = signal<YogaStyleDescription['id'] | null>(null);
  protected readonly allYogaHovered = signal(false);

  ngOnInit(): void {
    this.yogaStyles$ = this.yogaService.getYogaStyles();
  }

  protected setHoveredStyle(id: string): void {
    this.hoveredStyleId.set(id || null);
  }

  protected imageFor(style: YogaStyleDescription): string {
    return this.hoveredStyleId() === style.id ? style.hoverSrc : style.defaultSrc;
  }

  protected onStyleHeaderClick(id: string): void {
    this.router.navigate(['/classes', id]);
  }

  protected onBeyondHeaderClick() {
    this.router.navigate(['/beyond-practice-page']);

  }

  protected setAllYogaHovered(value: boolean): void {
    this.allYogaHovered.set(value);
  }

  protected allYogaImageSrc(): string {
    return this.allYogaHovered()
      ? '/assets/images/all-main2.png'
      : '/assets/images/all-main1.png';
  }

  protected onAllYogaClick(): void {
    this.router.navigate(['/classes', 'all']);
  }

  subscribe() {
    this.router.navigate(['teacher-subscribe-page']);
  }

  ourVision() {
    this.router.navigate(['our-vision-page']);

  }
}
