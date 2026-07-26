import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Gender } from '@models/enums/gender.enum';
import { Player } from '@models/player.model';
import { MainService } from '@services/main.service';

@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.scss'],
})
export class MyProfileComponent implements OnInit {
  player: any = {
    firstName: '',
    lastName: '',
    age: 0,
    gender: Gender.MALE,
    weight: 0,
    height: 0,
    yearsOfPlaying: 0,
    about: '',
  };

  processing = false;

  constructor(private mainService: MainService, private router: Router) {}

  ngOnInit() {
    const playerID = this.mainService.GlobalService.profile?.playerID;
    this.mainService.ApiService.PlayerService.fetchOne(playerID).subscribe(
      (player: Player) => {
        this.player = player;
      }
    );
  }

  updateProfile() {
    this.processing = true;

    const id = this.player.playerID;
    const data = { ...this.player };
    delete data.accountID;
    delete data.playerID;
    delete data.createdAt;

    this.mainService.ApiService.PlayerService.update(id, data).subscribe(
      (response: any) => {
        this.processing = false;
        this.player = response;
        this.mainService.UIService.successToast(
          'Profile Has Been Updated Successfuly'
        );
        this.router.navigate(['/player']);
      },
      (error: any) => {
        this.processing = false;
        this.mainService.UIService.dangerToast(error.error.message);
      }
    );
  }

  logout() {
    this.processing = false;
    this.router.navigate(['logout']);
  }
}
