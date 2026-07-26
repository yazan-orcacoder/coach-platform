import { Component, OnInit } from '@angular/core';
import { ApiService } from '@services/api.service';
import { MainService } from '@services/main.service';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.scss'],
})
export class LogoutComponent implements OnInit {
  constructor(private mainService: MainService) {}

  async ngOnInit() {
    this.mainService.GlobalService.logout();
    await this.mainService.ApiService.ChatService.logout();
    location.href = '/';
  }
}
