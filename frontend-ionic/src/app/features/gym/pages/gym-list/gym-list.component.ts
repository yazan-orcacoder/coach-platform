import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Gym } from '@models/gym.model';
import { MainService } from '@services/main.service';
import { debounceTime, distinctUntilChanged, startWith } from 'rxjs';

@Component({
  selector: 'app-gym-list',
  templateUrl: './gym-list.component.html',
  styleUrls: ['./gym-list.component.scss'],
})
export class GymListComponent implements OnInit {
  gyms: Gym[] = [];
  filteredGyms: Gym[] = [];
  page: number = 1;
  limit: number = 100;
  filter!: object;
  search: string = '';
  price: number = 0;

  constructor(private mainService: MainService, private router: Router) {}

  ngOnInit() {
    this.fetchGyms();
  }

  fetchGyms() {
    this.mainService.ApiService.GymService.fetchAll(
      this.page,
      this.limit,
      this.filter,
      this.search
    )
      .pipe(
        startWith({ count: 0, data: [] }),
        debounceTime(500),
        distinctUntilChanged()
      )
      .subscribe((gyms) => {
        this.gyms = gyms.data;
        this.filteredGyms = this.gyms;
      });
  }

  gymImage(gym: Gym): string {
    return this.mainService.ApiService.MediaService.getMedia(
      gym.logo ?? 'public/logo.png'
    );
  }

  onWatch(id: number) {
    this.router.navigate(['/search/gym', id]);
  }

  filterGyms() { 
      this.filteredGyms = this.gyms;

      if (this.price) {
        this.filteredGyms = this.filteredGyms.filter(
          (gym) => gym.price <= this.price
        );
  
        this.filteredGyms = this.filteredGyms.sort(
          (gym1, gym2) => gym1.price - gym2.price
        );
      }
  }
}
