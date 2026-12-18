import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class VideoPlaybackService {
  private readonly http = inject(HttpClient);

  createPlayback(videoId: string) {
    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const endpoint = isLocal
      ? 'http://127.0.0.1:5001/yoga-app-a3585/us-central1/getVideoWithToken'
      : 'https://us-central1-yoga-app-a3585.cloudfunctions.net/getVideoWithToken';

    return this.http.post<{ url: string }>(
      endpoint,
      { videoId }
    );
  }
}
