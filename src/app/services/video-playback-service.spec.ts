import { TestBed } from '@angular/core/testing';

import { VideoPlaybackService } from './video-playback-service';

describe('VideoPlaybackService', () => {
  let service: VideoPlaybackService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VideoPlaybackService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
