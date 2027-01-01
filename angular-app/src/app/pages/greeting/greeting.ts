import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-greeting',
  standalone: true,
  imports: [],
  templateUrl: './greeting.html',
  styleUrl: './greeting.css'
})
export class Greeting {
  @ViewChild('backgroundMusic')
  backgroundMusic!: ElementRef<HTMLAudioElement>;

  @ViewChild('spokenGreeting')
  spokenGreeting!: ElementRef<HTMLAudioElement>;

  isPlaying = false;

  async toggleAudio(): Promise<void> {
    const music = this.backgroundMusic.nativeElement;
    const voice = this.spokenGreeting.nativeElement;

    if (this.isPlaying) {
      music.pause();
      voice.pause();
      voice.currentTime = 0;
      this.isPlaying = false;
      return;
    }

    music.volume = 0.35;
    music.loop = true;
    voice.volume = 1.0;
    voice.currentTime = 0;

    try {
      await Promise.all([
        music.play(),
        voice.play()
      ]);

      this.isPlaying = true;
    } catch (error) {
      music.pause();
      voice.pause();
      voice.currentTime = 0;
      this.isPlaying = false;

      console.error('Audio playback failed:', error);
    }
  }
}
