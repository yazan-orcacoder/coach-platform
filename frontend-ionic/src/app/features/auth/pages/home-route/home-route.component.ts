import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '@services/api.service';
import { MainService } from '@services/main.service';

@Component({
  selector: 'app-home-route',
  templateUrl: './home-route.component.html',
  styleUrls: ['./home-route.component.scss'],
})
export class HomeRouteComponent implements OnInit, AfterViewInit {
  constructor(private mainService: MainService, private router: Router) {}

  route() {
    if (!this.mainService.GlobalService.isLoggedIn) return;
    if (this.mainService.GlobalService.isCoach) {
      this.router.navigate(['coach']);
      return;
    }
    if (this.mainService.GlobalService.isPlayer) {
      this.router.navigate(['player']);
      return;
    }
  }
  ngAfterViewInit(): void {
    this.route();
  }

  ngOnInit() {
    this.route();
  }
}
