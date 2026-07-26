import { Injectable } from '@angular/core';
import { ModalController, ToastController } from '@ionic/angular';
import { Subject } from 'rxjs';
import { ImageModalComponent } from 'src/app/image-modal/image-modal.component';
import { MediaService } from './api/media.service';

@Injectable({
  providedIn: 'root',
})
export class UIService {
  readonly updateUIEmitter = new Subject<void>();

  constructor(
    private readonly toastController: ToastController,
    private readonly modalController: ModalController,
    private readonly mediaService: MediaService,
  ) {}

  private async showToast(message: string, color: string, duration: number) {
    const toast = await this.toastController.create({
      message,
      duration,
      position: 'bottom',
      color,
      buttons: [
        {
          text: 'Close',
          role: 'cancel',
        },
      ],
    });

    await toast.present();
  }

  async normalToast(message: string) {
    await this.showToast(message, 'primary', 4000);
  }

  async successToast(message: string) {
    await this.showToast(message, 'success', 2000);
  }

  async dangerToast(message: string = 'Something went wrong, please try again later!') {
    await this.showToast(message, 'danger', 2000);
  }

  toMediaURI(src: string) {
    if (src.startsWith('http')) return src;
    return this.mediaService.getMedia(src);
  }

  async presentImage(imageSrc: string) {
    const modal = await this.modalController.create({
      component: ImageModalComponent,
      componentProps: {
        imageSrc: this.toMediaURI(imageSrc),
      },
    });

    return modal.present();
  }

  get UIEmitter() {
    return this.updateUIEmitter;
  }

  updateUI() {
    this.updateUIEmitter.next();
  }
}
