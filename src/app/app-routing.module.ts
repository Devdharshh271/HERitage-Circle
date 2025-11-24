import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'community', pathMatch: 'full' },

  {
    path: 'community',
    loadChildren: () =>
      import('./features/community/community.module').then(
        (m) => m.CommunityModule
      ),
  },

  { path: '**', redirectTo: 'community' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
