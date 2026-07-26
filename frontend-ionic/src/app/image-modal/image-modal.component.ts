import { Component, OnInit, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-image-modal',
  templateUrl: './image-modal.component.html',
  styleUrls: ['./image-modal.component.scss'],
})
export class ImageModalComponent implements OnInit {
  @Input() imageSrc: string = '';
  safeUrl: SafeResourceUrl = '';

  constructor(
    private modalController: ModalController,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    if (this.isValidYouTubeUrl(this.imageSrc)) {
      const videoId = this.extractVideoId(this.imageSrc);
      this.imageSrc = `https://www.youtube.com/embed/${videoId}`;
    }
    this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.imageSrc);
  }

  dismissModal() {
    this.modalController.dismiss();
  }

  private isValidYouTubeUrl(url: string): boolean {
    return /^(https?:\/\/)?(www\.)?youtu\.?be(\.com)?\/.+$/.test(url);
  }

  private extractVideoId(url: string): string {
    const videoIdMatches =
      url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/) ||
      url.match(/v=([a-zA-Z0-9_-]+)/);
    return videoIdMatches ? videoIdMatches[1] : '';
  }
}
