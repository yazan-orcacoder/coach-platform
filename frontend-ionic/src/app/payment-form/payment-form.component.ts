import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { MainService } from '@services/main.service';

@Component({
  selector: 'app-payment-form',
  templateUrl: './payment-form.component.html',
  styleUrls: ['./payment-form.component.scss'],
})
export class PaymentFormComponent implements OnInit {
  coins = 10;

  constructor(
    private mainService: MainService,
    private modalController: ModalController
  ) {}

  ngOnInit() {}

  async submit() {
    if (this.coins != 0) await this.modalController.dismiss(this.coins);
    else {
      this.mainService.UIService.dangerToast(
        'You Can Not Pay Less Than 1 Coin'
      );
    }
  }

  async close() {
    await this.modalController.dismiss();
  }
}
