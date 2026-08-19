import { Component, OnInit } from '@angular/core';
import { BlogPostService } from '../Services/blog-post.service';
import { Observable } from 'rxjs';
import { BlogPosts } from '../models/blog-post.model';


@Component({
  selector: 'app-blogpost-list',
  templateUrl: './blogpost-list.component.html',
  styleUrls: ['./blogpost-list.component.css'],
  
})
export class BlogpostListComponent implements OnInit {


blogPost$?:Observable<BlogPosts[]>

  constructor(private BlogPosts:BlogPostService) {
    
  }

  ngOnInit(): void {
   this.blogPost$= this.BlogPosts.getAllBlogPosts();
  }

}
