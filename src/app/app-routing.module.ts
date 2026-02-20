import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostDashboardComponent } from './shared/components/post-dashboard/post-dashboard.component';
import { PostFormComponent } from './shared/components/post-dashboard/post-form/post-form.component';
import { PostsComponent } from './shared/components/post-dashboard/posts/posts.component';

const routes: Routes = [
  {
    path : 'posts',
    component : PostDashboardComponent
  },
  {
    path : '',
    redirectTo : 'posts',
    pathMatch : 'full'
  },
  {
    path : 'posts/addposts',
    component : PostFormComponent
  },
  {
    path : 'posts/:id',
    component : PostsComponent
  },{
    path : 'posts/:id/edit',
    component : PostFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
