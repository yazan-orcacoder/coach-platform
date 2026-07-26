import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { Gym } from '@models/gym.model';
import { MainService } from '@services/main.service';
import { MapOptions, tileLayer, latLng, Map, marker, icon } from 'leaflet';
import { ImageModalComponent } from 'src/app/image-modal/image-modal.component';
import { register } from 'swiper/element/bundle';

register();

@Component({
  selector: 'app-gym-profile',
  templateUrl: './gym-profile.component.html',
  styleUrls: ['./gym-profile.component.scss'],
})
export class GymProfileComponent implements OnInit {
  gym!: Gym;
  options: MapOptions = {
    layers: [
      tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        opacity: 0.7,
        maxZoom: 19,
        detectRetina: true,
      }),
    ],
    zoom: 15,
    center: latLng(33.5138, 36.2765),
  };

  map!: Map;

  constructor(
    public mainService: MainService,
    private activatedRoute: ActivatedRoute,
    private modalController: ModalController
  ) {}

  ngOnInit() {}

  gymImage(path: string | undefined): string {
    return this.mainService.ApiService.MediaService.getMedia(
      path ?? 'public/logo.png'
    );
  }

  async presentImageModal(imageSrc: string) {
    const modal = await this.modalController.create({
      component: ImageModalComponent,
      componentProps: {
        imageSrc: imageSrc,
      },
    });
    return await modal.present();
  }

  async showImage(path: any) {
    await this.presentImageModal(this.gymImage(path));
  }

  onMapReady(map: any) {
    this.map = map;
    const gymID = this.activatedRoute.snapshot.params['id'];
    this.mainService.ApiService.GymService.fetchOne(gymID).subscribe(
      (gym: Gym) => {
        this.gym = gym;
        this.addMarker();
      }
    );
  }

  addMarker() {
    marker([this.gym.latitude, this.gym.longitude], {
      icon: icon({
        iconUrl: 'assets/icon/map-icon (2).png',
        iconSize: [30, 30],
      }),
    }).addTo(this.map);

    this.map.setView([this.gym.latitude, this.gym.longitude]);

    setTimeout(() => {
      this.map.invalidateSize();
    }, 10);
  }
}
