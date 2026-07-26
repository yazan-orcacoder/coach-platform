import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Enrollment } from '@models/enrollment.model';
import { Gym } from '@models/gym.model';
import { MainService } from '@services/main.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-enrollments',
  templateUrl: './enrollments.component.html',
  styleUrls: ['./enrollments.component.scss'],
})
export class EnrollmentsComponent implements OnInit {
  enrollments: Enrollment[] = [];

  constructor(private mainService: MainService, private router: Router) {}

  ngOnInit() {
    this.mainService.ApiService.GymService.fetchEnrollments(1, 100).subscribe(
      (enrollments) => {
        this.enrollments = enrollments.data;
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
