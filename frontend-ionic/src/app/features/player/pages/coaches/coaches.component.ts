import { Component, OnInit } from '@angular/core';
import { MainService } from '@services/main.service';
import { firstValueFrom } from 'rxjs';
import { ModalController } from '@ionic/angular';
import { ImageModalComponent } from 'src/app/image-modal/image-modal.component';

@Component({
  selector: 'app-coaches',
  templateUrl: './coaches.component.html',
  styleUrls: ['./coaches.component.scss'],
})
export class CoachesComponent implements OnInit {
  selectedCategory = null;
  searchName = '';
  filteredCoaches: any[] = [];
  coaches: any[] = [];
  categoryOptions: any[] = [];
  training: any[] = [];
  processing = false;
  player: any;

  filter = {
    age: undefined,
    selectedGender: 'all',
    yearsOfExperience: 0,
    mostRated: false,
    price: 0
  };

  constructor(public mainService: MainService) {}

  ngOnInit() {
    this.fetchTraining();
    this.fetchCategoryOptions();
  }

  async contactCoach(coach: any) {
    if (this.processing || coach._connect) return;

    try {
      this.processing = true;
      await firstValueFrom(
        this.mainService.ApiService.TrainingService.createTraining(
          this.mainService.GlobalService.profile.playerID,
          coach.coachID
        )
      );
      coach._connect = 'pending';
    } catch {
    } finally {
      this.processing = false;
    }
  }

  async fetchCategoryOptions() {
    this.categoryOptions = await firstValueFrom(
      this.mainService.ApiService.CategoryService.fetchCategoryOptions()
    );
    this.selectedCategory = this.categoryOptions[0].name;
    this.fetchCoaches();
  }

  async fetchCoaches() {
    if (!this.selectedCategory) return;

    let selectedId = this.categoryOptions.find(
      (e) => e.name == this.selectedCategory
    ).categoryID;
    this.coaches = await firstValueFrom(
      this.mainService.ApiService.CategoryService.fetchCoaches(selectedId)
    );
    this.coaches = this.coaches.map((c) => {
      if(!c.rating) c.rating = 0;
      let t = this.training.find((t) => t.coachID == c.coachID);
      if (!t) return c;
      c._connect = t.status;
      return c;
    });
    this.filterCoaches();
  }

  async showCertificate(coach: any) {
    await this.mainService.UIService.presentImage(coach.certificatePath);
  }

  async fetchTraining() {
    this.training = await firstValueFrom(
      this.mainService.ApiService.TrainingService.fetchPlayerTraining(
        this.mainService.GlobalService.profile
      )
    );
  }

  filterCoaches() {
    this.filteredCoaches = this.coaches;

    if (this.searchName) {
      this.filteredCoaches = this.filteredCoaches.filter(
        (coach) =>
          coach.firstName
            .toLowerCase()
            .includes(this.searchName.toLowerCase()) ||
          coach.lastName.toLowerCase().includes(this.searchName.toLowerCase())
      );
    }

    if (this.filter.age) {
      this.filteredCoaches = this.filteredCoaches.filter(
        (coach) => coach.age === this.filter.age
      );
    }

    if (this.filter.selectedGender != 'all') {
      this.filteredCoaches = this.filteredCoaches.filter(
        (coach) => coach.gender === this.filter.selectedGender
      );
    }

    if (this.filter.yearsOfExperience) {
      this.filteredCoaches = this.filteredCoaches.filter(
        (coach) => coach.yearsOfExperience >= this.filter.yearsOfExperience
      );
    }

    if (this.filter.price) {
      this.filteredCoaches = this.filteredCoaches.filter(
        (coach) => coach.price <= this.filter.price
      );

      this.filteredCoaches = this.filteredCoaches.sort(
        (coach1, coach2) => coach1.price - coach2.price
      );
    }

    if (this.filter.mostRated) {
      this.filteredCoaches = this.filteredCoaches.sort(
        (coach1, coach2) => coach2.rating - coach1.rating
      );
    }
  }
}
