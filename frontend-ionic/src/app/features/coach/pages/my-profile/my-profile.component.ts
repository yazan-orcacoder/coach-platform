import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Coach } from '@models/coach.model';
import { Gender } from '@models/enums/gender.enum';
import { MainService } from '@services/main.service';

@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.scss'],
})
export class MyProfileComponent implements OnInit {
  coach: any = {
    firstName: '',
    lastName: '',
    age: 0,
    gender: Gender.MALE,
    yearsOfExperience: 0,
    about: '',
    price: 0,
  };

  processing = false;

  constructor(private mainService: MainService, private router: Router) {}

  ngOnInit() {
    const coachID = this.mainService.GlobalService.profile?.coachID;
    this.mainService.ApiService.CoachService.fetchOne(coachID).subscribe(
      (coach: Coach) => {
        this.coach = coach;
        if (this.coach.rating == null) this.coach.rating = 0.0;
      }
    );
  }

  updateProfile() {
    this.processing = true;

    const id = this.coach.coachID;
    const data = this.coach;
    delete data.accountID;
    delete data.coachID;
    delete data.createdAt;
    delete data.rating;

    this.mainService.ApiService.CoachService.update(id, data).subscribe(
      (response: any) => {
        this.processing = false;
        this.coach = response;
        this.mainService.UIService.successToast(
          'Profile Has Been Updated Successfuly'
        );
        this.router.navigate(['/coach']);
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
