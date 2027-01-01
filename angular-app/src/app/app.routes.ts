import { Routes } from '@angular/router';

import { Greeting } from './pages/greeting/greeting';

export const routes: Routes = [
  { path: '', component: Greeting },
  { path: '**', redirectTo: '' }
];
