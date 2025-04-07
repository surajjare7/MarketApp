import { Routes } from '@angular/router';
import { FloaterOnboardingComponent } from './floater-onboarding/floater-onboarding.component';
import { NavbarComponent } from './navbar/navbar.component';
import { LandingPageComponent } from './landing-page/landing-page.component';


export const routes: Routes = [
	{ path: '', redirectTo: 'landingPage', pathMatch: 'full' },
	{ path: 'landingPage', component: LandingPageComponent },
	{ path: 'floaterOnboarding', component: FloaterOnboardingComponent }	
];


// export const routes: Routes = [
//   { path: '', redirectTo: 'landingPage', pathMatch: 'full' },
//   {
//     path: '',
//     component: NavbarComponent,
//     children: [
//       { path: 'landingPage', component: LandingPageComponent },
//       { path: 'floaterOnboarding', component: FloaterOnboardingComponent }
//     ]
//   }
// ];
