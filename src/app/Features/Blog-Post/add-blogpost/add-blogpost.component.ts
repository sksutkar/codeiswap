import { Component, OnInit } from '@angular/core';
import { AddBlogPostModel } from '../models/add-blogpost.model';
import { BlogPostService } from '../Services/blog-post.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Category } from '../../Category/Models/Category';
import { CategoryServiceService } from '../../Category/Services/category-service.service';

@Component({
  selector: 'app-add-blogpost',
  templateUrl: './add-blogpost.component.html',
  styleUrls: ['./add-blogpost.component.css']
})
export class AddBlogpostComponent implements OnInit {

  Models: AddBlogPostModel
  categories$?: Observable<Category[]>

  constructor(private BlogService: BlogPostService, private Router: Router, private category: CategoryServiceService) {
    this.Models = {
      title: '',
      shortDescription: '',
      content: '',
      featuredImageUrl: '',
      urlHandle: '',
      author: '',
      publishedDate: new Date(),
      isVisible: true,
      categories:[]
    }
  }
  ngOnInit(): void {
    this.categories$ = this.category.getAllCategory();
  }

  FormSubmit(): void {
    this.BlogService.CreateBlogPost(this.Models)
      .subscribe({
        next: () => {
          this.Router.navigateByUrl('/admin/blogposts');
        }
      })

  }

}
