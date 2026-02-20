import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Iposts } from '../models/posts';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  BASE_URL : string = environment.BASE_URL
  POST_URL : string = `${this.BASE_URL}/posts.json`

  constructor(
    private _httpClient : HttpClient
  ) { }

  fetchAllPosts() : Observable<Iposts[]>{
    return this._httpClient.get<any>(this.POST_URL).pipe(
      map(obj => {
        let postArr : Array<Iposts> = []
        for(const key in obj){
          postArr.unshift({...obj[key],id : key})
        }
        return postArr
      })
    )
  }


  addPost(obj : Iposts):Observable<{name : string}>{
    return this._httpClient.post<any>(this.POST_URL,obj)
  }

  fetchPostById(id : string) : Observable<Iposts> {
    let POSTS_URL = `${this.BASE_URL}/posts/${id}.json`
    console.log(POSTS_URL);

    return this._httpClient.get<Iposts>(POSTS_URL) 
  }


  updatePost(update : Iposts) : Observable<Iposts>{
     let UPDATE_URL = `${this.BASE_URL}/posts/${update.id}.json`
     console.log(UPDATE_URL);
     
     return this._httpClient.patch<Iposts>(UPDATE_URL,update)
  }

  removePost(id : string ) : Observable<Iposts>{
    let REMOVE_URL = `${this.BASE_URL}/posts/${id}.json`
    return this._httpClient.delete<Iposts>(REMOVE_URL)
  }


}
