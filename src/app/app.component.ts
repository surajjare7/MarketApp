import { Component, NgModule } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FloaterOnboardingComponent } from "./floater-onboarding/floater-onboarding.component";
import { NavbarComponent } from "./navbar/navbar.component";
import { LandingPageComponent } from "./landing-page/landing-page.component";
import { AuthModalComponent } from './auth-modal/auth-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FloaterOnboardingComponent, NavbarComponent, LandingPageComponent, AuthModalComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {
  title = 'MarketApp';
}
