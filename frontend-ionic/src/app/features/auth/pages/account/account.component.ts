import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MainService } from '@services/main.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-account',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss'],
})
export class AccountComponent implements OnInit {
  formData: any = {
    password: '',
    email: '',
    profileImage: '',
    phoneNumber: '',
  };

  profileImageFile: File | null = null;

  processing = false;

  constructor(
    private mainService: MainService,
    private router: Router,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.formData = { ...this.mainService.GlobalService.profile.account };
  }

  onProfileImageChange(event: any) {
    this.profileImageFile = event.target.files[0];
  }

  async submitForm() {
    this.processing = true;

    if (this.profileImageFile) {
      this.formData.profileImage = await firstValueFrom(
        this.mainService.ApiService.MediaService.uploadImage(
          //@ts-ignore
          this.profileImageFile
        )
      );
    }
    const data = { ...this.formData };

    delete data.accountID;
    delete data.coins;
    delete data.role;
    delete data.active;
    delete data.createdAt;
    if (data.password === '') delete data.password;

    this.mainService.ApiService.AccountService.update(data).subscribe(
      (response) => {
        this.mainService.GlobalService.updateAccount(response);
        this.processing = false;
        this.mainService.UIService.successToast(
          'Settings Has Been Updated Successfuly'
        );

        if (this.mainService.GlobalService.isPlayer) {
          this.router.navigate(['/player']);
        } else {
          this.router.navigate(['/coach']);
        }
      },
      (error) => {
        this.mainService.UIService.dangerToast(error.error.message);
        this.processing = false;
      }
    );
  }

  back() {
    this.location.back();
  }
}
