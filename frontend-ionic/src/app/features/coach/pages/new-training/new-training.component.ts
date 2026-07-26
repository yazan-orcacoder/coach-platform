import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MainService } from '@services/main.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-training',
  templateUrl: './training.component.html',
  styleUrls: ['./training.component.scss'],
})
export class NewTrainingComponent implements OnInit {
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

  removeTraining(r: any) {
    this.trainings = this.trainings.filter((e) => e != r);
  }

  processing = false;
  async acceptRequest(r: any) {
    if (this.processing) return;
    try {
      this.processing = true;
      await firstValueFrom(
        this.mainService.ApiService.TrainingService.acceptCoachTraining(r)
      );
      this.removeTraining(r);
      this.mainService.UIService.updateUI();
    } catch {
    } finally {
      this.processing = false;
    }
  }
  async refuseRequest(r: any) {
    if (this.processing) return;

    try {
      this.processing = true;
      await firstValueFrom(
        this.mainService.ApiService.TrainingService.refuseCoachTraining(r)
      );
      this.removeTraining(r);
      this.mainService.UIService.updateUI();
    } catch {
    } finally {
      this.processing = false;
    }
  }
  async fetchTraining() {
    this.trainings = await firstValueFrom(
      this.mainService.ApiService.TrainingService.fetchCoachPendingPlayers(
        this.mainService.GlobalService.profile
      )
    );
  }
}
