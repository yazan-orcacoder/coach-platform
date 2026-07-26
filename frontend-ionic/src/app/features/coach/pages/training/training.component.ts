import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MainService } from '@services/main.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-training',
  templateUrl: './training.component.html',
  styleUrls: ['./training.component.scss'],
})
export class TrainingComponent implements OnInit {
  constructor(
    public mainService: MainService,
    public activatedRouter: ActivatedRoute
  ) {}
  trainings: any[] = [];
  ngOnInit() {
    this.activatedRouter.params.subscribe((e) => {
      this.fetchTraining();
    });
  }
  async fetchTraining() {
    this.trainings = await firstValueFrom(
      this.mainService.ApiService.TrainingService.fetchCoachPlayers(
        this.mainService.GlobalService.profile
      )
    );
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
