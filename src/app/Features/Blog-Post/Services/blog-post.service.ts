import { Injectable } from '@angular/core';
import { AddBlogPostModel } from '../models/add-blogpost.model';
import { Observable } from 'rxjs';
import { BlogPosts } from '../models/blog-post.model';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BlogPostService {

  constructor(private Https: HttpClient) { }

  CreateBlogPost(data: AddBlogPostModel): Observable<BlogPosts> {
    return this.Https.post<BlogPosts>(`${environment.apiUrl}/api/BlogPost`, data);
  }


  getAllBlogPosts():Observable<BlogPosts[]>{
    return this.Https.get<BlogPosts[]>(`${environment.apiUrl}/api/BlogPost`);
  }

  
}
