import { Component, OnInit, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '@services/api.service';
import { MainService } from '@services/main.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
})
export class SignupComponent {
  signupForm: FormGroup;
  profileImageFile: File | null = null;
  certificateFile: File | null = null;
  categoryOptions: any[] = [];
  certificateError: string | null = null;
  imageError: string | null = null;
  error: string | null = null;
  processing: boolean | null = null;
  account: any;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly mainService: MainService,
    private readonly router: Router,
  ) {
    this.signupForm = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      age: [, [Validators.min(16), Validators.max(120)]],
      gender: ['female', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [this.passwordStrengthValidator()]],
      phoneNumber: ['', [Validators.required]],
      role: ['player', Validators.required],
      categoryID: [''],
      about: [''],
      weight: [],
      height: [],
      yearsOfPlaying: [],
      yearsOfExperience: [],
      price: [],
    });
  }

  coachFields = ['categoryID', 'yearsOfExperience', 'price'];
  userFields = ['weight', 'height', 'yearsOfPlaying'];

  listenUserTypeChanges() {
    this.signupForm.get('role')?.valueChanges.subscribe((value) => {
      let valid = [];
      let clear = [];

      if (value === 'coach') {
        valid = this.coachFields;
        clear = this.userFields;
      } else {
        clear = this.coachFields;
        valid = this.userFields;
      }

      for (let t of valid) {
        const control = this.signupForm.get(t);
        control?.setValidators([Validators.required]);
        control?.updateValueAndValidity();
      }

      for (let t of clear) {
        const control = this.signupForm.get(t);
        control?.clearValidators();
        control?.updateValueAndValidity();
      }
    });
  }

  ngOnInit() {
    this.fetchCategoryOptions();
    this.listenUserTypeChanges();
  }

  async fetchCategoryOptions() {
    this.categoryOptions = await firstValueFrom(
      this.mainService.ApiService.CategoryService.fetchCategoryOptions()
    );
  }

  async onSignup() {
    if (this.processing || this.signupForm.invalid) return;

    this.certificateError = null;
    this.imageError = null;
    if (!this.profileImageFile) {
      this.imageError = 'Please add a profile image';
    }
    if (this.isCoach() && !this.certificateFile) {
      this.certificateError = 'Please add an image of the certificate';
    }
    if (this.certificateError || this.imageError) return;

    try {
      this.processing = true;
      const req = this.signupForm.value;
      req.profileImage = await firstValueFrom(
        this.mainService.ApiService.MediaService.uploadImage(
          //@ts-ignore
          this.profileImageFile,
        ),
      );

      if (this.isCoach()) {
        req.certificatePath = await firstValueFrom(
          this.mainService.ApiService.MediaService.uploadImage(
            //@ts-ignore
            this.certificateFile,
          ),
        );
      }

      if (!this.account) {
        this.account = await firstValueFrom(
          this.mainService.ApiService.AccountService.signup(req),
        );
      }

      req.accountID = this.account.account.accountID;

      this.mainService.GlobalService.register({ token: this.account.token });

      const profile = this.isCoach()
        ? await firstValueFrom(this.mainService.ApiService.CoachService.createCoach(req))
        : await firstValueFrom(this.mainService.ApiService.PlayerService.createPlayer(req));

      profile.token = this.account.token;
      this.mainService.GlobalService.register(profile);
      await this.mainService.ApiService.ChatService.createChatUser(profile);
      window.location.href = '/';
    } catch (e: any) {
      this.mainService.UIService.dangerToast(e.error.message);
      this.error = e.error.message;
    } finally {
      this.processing = false;
    }
  }

  isCoach(): boolean {
    return this.signupForm.get('role')?.value === 'coach';
  }

  isPlayer(): boolean {
    return this.signupForm.get('role')?.value === 'player';
  }

  onProfileImageChange(event: any) {
    this.profileImageFile = event.target.files[0];
  }

  onCertificateChange(event: any) {
    this.certificateFile = event.target.files[0];
  }

  passwordStrengthValidator() {
    return (control: any) => {
      const password = control.value;
      if (!password || password.length < 6) {
        return { passwordStrength: true };
      }

      const lowercaseRegex = /(?=(.*[a-z]){2,})/;
      const uppercaseRegex = /(?=(.*[A-Z]){2,})/;
      const numberRegex = /(?=.*\d)/;
      const symbolRegex = /(?=.*[@#$!%*?&])/;

      if (
        !lowercaseRegex.test(password) ||
        !uppercaseRegex.test(password) ||
        !numberRegex.test(password) ||
        !symbolRegex.test(password)
      ) {
        return { passwordStrength: true };
      }

      return null;
    };
  }
}
