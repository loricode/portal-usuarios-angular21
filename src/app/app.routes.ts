import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'auth',
        loadChildren: () => import('./presentation/pages/auth/auth-routing').then(m => m.AuthRouting),
    },
    {
        path:'',
        loadComponent: () => import('./presentation/pages/home/home').then(c => c.Home),
    },
    {
        path:'course/:id',
        loadComponent: () => import('./presentation/pages/course/course').then(c => c.Course),
    },
];
