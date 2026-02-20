import { Component, OnInit } from '@angular/core';
import { PostsService } from '../../service/posts.service';
import { Iposts } from '../../models/posts';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  postsArr : Array<Iposts> = []

  constructor(
    private _postService : PostsService
  ) { }

  ngOnInit(): void {
    this.fetchData()
  }

  trackById(index : number,post : Iposts){
    return post.id
  }

  fetchData(){
    this._postService.fetchAllPosts().subscribe({
      next : data => {
        console.log(data);
        this.postsArr = data
      }
    })
  }


}
