import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Gym } from '@models/gym.model';
import { MainService } from '@services/main.service';
import { Map, MapOptions, tileLayer, latLng, marker, icon } from 'leaflet';
import { Geolocation } from '@capacitor/geolocation';

@Component({
  selector: 'app-gym-map',
  templateUrl: './gym-map.component.html',
  styleUrls: ['./gym-map.component.scss'],
})
export class GymMapComponent implements OnInit {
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
  gyms: Gym[] = [];

  constructor(private mainService: MainService) {}

  ngOnInit(): void {}

  onMapReady(map: any) {
    this.map = map;

    this.fetchGyms();
  }

  async addMarkers() {
    for (const gym of this.gyms) {
      marker([gym.latitude, gym.longitude], {
        icon: icon({
          iconUrl: 'assets/icon/map-icon (2).png',
          iconSize: [30, 30],
        }),
      })
        .addTo(this.map)
        .bindPopup(gym.name)
        .openPopup();
    }

    const position = await Geolocation.getCurrentPosition();
    const location = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
    };

    marker([location.latitude, location.longitude], {
      icon: icon({
        iconUrl: 'assets/icon/map-icon (2).png',
        iconSize: [30, 30],
      }),
    })
      .addTo(this.map)
      .bindPopup('Your Location')
      .openPopup();

    this.map.setView([location.latitude, location.longitude]);

    setTimeout(() => {
      this.map.invalidateSize();
    }, 10);
  }

  private fetchGyms() {
    this.mainService.ApiService.GymService.fetchAll(1, 1000).subscribe(
      (gyms) => {
        this.gyms = gyms.data;
        this.addMarkers();
      }
    );
  }
}
