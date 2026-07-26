import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { MainService } from '@services/main.service';

@Component({
  selector: 'app-rate-form',
  templateUrl: './rate-form.component.html',
  styleUrls: ['./rate-form.component.scss'],
})
export class RateFormComponent implements OnInit {
  stars: { selected: boolean }[] = [
    { selected: false },
    { selected: false },
    { selected: false },
    { selected: false },
    { selected: false },
  ];

  constructor(private modalController: ModalController) {}

  selectStar(selectedStar: { selected: boolean }) {
    const selectedIndex = this.stars.indexOf(selectedStar);

    for (let i = 0; i <= selectedIndex; i++) {
      this.stars[i].selected = true;
    }

    for (let i = selectedIndex + 1; i < this.stars.length; i++) {
      this.stars[i].selected = false;
    }
  }

  ngOnInit() {}

  async submitRating() {
    let rate = 0;
    for (let i = 0; i < this.stars.length; i++) {
      if (this.stars[i].selected) rate++;
    }

    if (rate != 0) await this.modalController.dismiss(rate);
    else this.close();
  }

  async close() {
    await this.modalController.dismiss();
  }
}
