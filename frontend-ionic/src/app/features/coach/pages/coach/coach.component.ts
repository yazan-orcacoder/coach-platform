import { Component, OnInit } from '@angular/core';
import { MainService } from '@services/main.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-coach',
  templateUrl: './coach.component.html',
  styleUrls: ['./coach.component.scss'],
})
export class CoachComponent implements OnInit {
  constructor(private mainService: MainService) {}
  newRequests = 0;

  async updateRequests() {
    this.newRequests = await firstValueFrom(
      this.mainService.ApiService.TrainingService.fetchCoachPendingPlayersCount(
        this.mainService.GlobalService.profile
      )
    );
  }
  ngOnInit() {
    this.updateRequests();
    this.mainService.UIService.UIEmitter.subscribe(() => this.updateRequests());
  }
}
