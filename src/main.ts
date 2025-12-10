import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { App } from './app/app';
import { Home } from './app/pages/home/home';
import { About } from './app/pages/about/about';
import { Services } from './app/pages/services/services';
import { Projects } from './app/pages/projects/projects';
import { Contact } from './app/pages/contact/contact';

// Define routes
const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'services', component: Services },
  { path: 'projects', component: Projects },
  { path: 'contact', component: Contact },
];

// Bootstrap the standalone app with routing
bootstrapApplication(App, {
  providers: [
    importProvidersFrom(RouterModule.forRoot(routes))
  ]
});
