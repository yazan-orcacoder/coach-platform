import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { MainService } from '@services/main.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  error: string | null = null;
  processing = false;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly mainService: MainService,
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      role: ['player', Validators.required],
    });
  }

  ngOnInit(): void {}

  async onLogin(): Promise<void> {
    if (this.processing || this.loginForm.invalid) {
      return;
    }

    this.error = null;
    this.processing = true;

    try {
      const account = await firstValueFrom(
        this.mainService.ApiService.AccountService.login(this.loginForm.value),
      );

      this.mainService.GlobalService.register(account);
      window.location.href = '/';
    } catch (e: any) {
      this.error = e?.error?.message ?? 'Unable to sign in right now.';
    } finally {
      this.processing = false;
    }
  }
}
