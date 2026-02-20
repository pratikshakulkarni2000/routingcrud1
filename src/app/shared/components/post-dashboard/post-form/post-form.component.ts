import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iposts } from 'src/app/shared/models/posts';
import { PostsService } from 'src/app/shared/service/posts.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  postForm !: FormGroup
  isInEditMode : boolean = false
  postId !: string
  postObj !: Iposts

  constructor(
    private _postService : PostsService,
    private _router : Router,
    private _routes : ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.createPForm()
    this.patchData()
  }

  createPForm(){
    this.postForm = new FormGroup({
      title : new FormControl(null,[Validators.required]),
      content : new FormControl(null,[Validators.required]),
      postId : new FormControl(null,[Validators.required])
    })
  }

  onSubmit(){
    if(this.postForm.valid){
      let Post_obj = this.postForm.value
      console.log(Post_obj);

      this._postService.addPost(Post_obj).subscribe({
        next : data => {
          // absolute path to navigate to the dashboard after adding card
          this._router.navigate(['posts'])
        },
        error : err => {
          console.log(err);
        }
      })
    }
  }


  patchData(){
    this.postId = this._routes.snapshot.params['id']
    console.log(this.postId)

    if(this.postId){
      this._postService.fetchPostById(this.postId).subscribe({
        next :data => {
          this.postObj =data
          console.log(data);
           
          this.isInEditMode = true
          this.postForm.patchValue(data)
        },
        error : err => {
          console.log(err)
        }
      })
    }

  }


  onUpdate(){
    if(this.postForm.valid){
      let obj : Iposts = {
        ...this.postForm.value,
        id : this.postId 
      }
      console.log(obj);
      
      this._postService.updatePost(obj).subscribe({
        next : data => {
          console.log(data);

          this._router.navigate(['posts'])
        },
        error :err => {
          console.log(err);
          
        }
      })
    }
  }


}
