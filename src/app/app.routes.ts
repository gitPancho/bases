import { Routes } from '@angular/router';
import { CounterPageComponenet } from './pages/counter/counter-page.component';
import { HeroPageComponent } from './pages/hero/hero-page.component';

export const routes: Routes = [
  {
    path: '',
    component: CounterPageComponenet,
  },
  {
    path: 'hero',
    component: HeroPageComponent,
  },
];
