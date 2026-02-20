import { Dialog } from '@angular/cdk/dialog';
import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iposts } from 'src/app/shared/models/posts';
import { PostsService } from 'src/app/shared/service/posts.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { filter, switchMap } from 'rxjs';

@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.scss']
})
export class PostsComponent implements OnInit {

  postObj !: Iposts
  postId !: string

  constructor(
    private _postService : PostsService,
    private _routes : ActivatedRoute,
    private _router : Router,
    private _dialog : MatDialog
  ) { }

  ngOnInit(): void {
    this.postId = this._routes.snapshot.params['id']
    this.getObj()
    
    console.log(this.postId)
  }

  getObj(){
    this.postId = this._routes.snapshot.params['id']
    if(this.postId){
      this._postService.fetchPostById(this.postId)
          .subscribe({
            next : data => {
              console.log(data);
              
              this.postObj = {...data, id : this.postId}
            }
          })
    }
  }

  onRemove(){
    let matConfig = new MatDialogConfig()
    matConfig.data = `Are you sure to remove this card?`
    matConfig.width = "500px"

    let matRef = this._dialog.open(GetConfirmComponent,matConfig)
    matRef.afterClosed().pipe(
      filter(flag => flag === true),
      switchMap( () => {
        return this._postService.removePost(this.postId)
      })
    )
    .subscribe({
      next  : data => {
        this._router.navigate(['posts'])
      }
    })
  }

  

}
