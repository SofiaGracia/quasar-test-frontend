import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SeedService } from '@shared/services/seed.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  constructor() {
    inject(SeedService).seed();
  }
}
