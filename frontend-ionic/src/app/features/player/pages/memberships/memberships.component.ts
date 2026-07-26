import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Gym } from '@models/gym.model';
import { Membership } from '@models/membership.model';
import { MainService } from '@services/main.service';

@Component({
  selector: 'app-memberships',
  templateUrl: './memberships.component.html',
  styleUrls: ['./memberships.component.scss'],
})
export class MembershipsComponent implements OnInit {
  memberships: Membership[] = [];

  constructor(private mainService: MainService, private router: Router) {}

  ngOnInit() {
    this.mainService.ApiService.GymService.fetchMemberships(1, 100).subscribe(
      (memberships) => {
        this.memberships = memberships.data;
      }
    );
  }

  gymImage(gym: Gym | undefined): string {
    return this.mainService.ApiService.MediaService.getMedia(
      gym?.logo ?? 'public/logo.png'
    );
  }

  onWatch(id: number | undefined) {
    this.router.navigate(['/search/gym', id]);
  }
}
