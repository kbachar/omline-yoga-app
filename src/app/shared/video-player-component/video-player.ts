import { ChangeDetectionStrategy, Component, inject, input, OnInit, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { VideoPlaybackService } from '../../services/video-playback-service';

@Component({
  selector: 'app-video-player',
  imports: [],
  templateUrl: './video-player.html',
  styleUrl: './video-player.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoPlayer implements OnInit {
  readonly videoId = input.required<string>();
  readonly Width = input<number>(835);
  readonly startLoading = input(true);

  readonly videoUrl = signal('');
  readonly loading = signal(false);
  readonly error = signal('');

  private readonly playback = inject(VideoPlaybackService);

  ngOnInit(): void {
    if (this.loading()) return;
    if (this.startLoading()) this.loadVideo();

  }

  loadVideo() {
    this.loading.set(true);
    this.error.set('');

    this.playback.createPlayback(this.videoId())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: result => {
          console.log(result.url);
          this.videoUrl.set(result.url);
        },
        error: () => this.error.set('Unable to load this class.')
      });
  }
}
