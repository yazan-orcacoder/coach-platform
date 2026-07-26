import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { MainService } from '@services/main.service';
import { firstValueFrom } from 'rxjs';
import { RateFormComponent } from '../rate-form/rate-form.component';
import { PaymentFormComponent } from 'src/app/payment-form/payment-form.component';

@Component({
  selector: 'app-training',
  templateUrl: './training.component.html',
  styleUrls: ['./training.component.scss'],
})
export class TrainingComponent implements OnInit {
  constructor(
    public mainService: MainService,
    private activatedRouter: ActivatedRoute,
    private modalController: ModalController
  ) {}
  trainings: any[] = [];
  ngOnInit() {
    this.activatedRouter.params.subscribe((e) => {
      this.fetchTraining();
    });
  }
  async fetchTraining() {
    this.trainings = await firstValueFrom(
      this.mainService.ApiService.TrainingService.fetchPlayerCoaches(
        this.mainService.GlobalService.profile
      )
    );
  }

  async rate(id: number) {
    const modal = await this.modalController.create({
      component: RateFormComponent,
    });

    modal.onDidDismiss().then((result) => {
      if (result.data) {
        const rating = result.data;
        this.mainService.ApiService.TrainingService.rateTraining({
          value: rating,
          trainingID: id,
        }).subscribe(
          (response) => {
            this.mainService.UIService.successToast(
              'Coach Has Been Rated Successfully'
            );
          },
          (error) => {
            this.mainService.UIService.dangerToast(error.error.message);
          }
        );
      }
    });
    await modal.present();
  }

  async pay(id: number) {
    const modal = await this.modalController.create({
      component: PaymentFormComponent,
    });

    modal.onDidDismiss().then((result) => {
      if (result.data) {
        const coins = result.data;
        this.mainService.ApiService.AccountService.pay({
          coins: coins,
          senderID: this.mainService.GlobalService.profile.account.accountID,
          receiverID: id,
        }).subscribe(
          (response) => {
            this.mainService.UIService.successToast(
              'Offer Has Been Created Successfully'
            );
          },
          (error) => {
            this.mainService.UIService.dangerToast(error.error.message);
          }
        );
      }
    });
    await modal.present();
  }

  remove(id: number) {
    this.mainService.ApiService.TrainingService.remvoeTraining(id).subscribe(
      (response) => {
        this.mainService.UIService.successToast(
          'Training Has Been Canceled Successfully'
        );
        this.trainings = this.trainings.filter((training) => {
          return training.trainingID != id;
        });
      },
      (error) => {
        this.mainService.UIService.dangerToast(error.error.message);
      }
    );
  }
}
