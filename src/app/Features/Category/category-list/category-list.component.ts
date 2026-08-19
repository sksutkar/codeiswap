import { Component, OnInit } from '@angular/core';
import { CategoryServiceService } from '../Services/category-service.service';
import { Category } from '../Models/Category';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.css'],
 
})
export class CategoryListComponent implements OnInit {

  categories$?:Observable<Category[]>;

constructor(private categoryService: CategoryServiceService) { 

}
  ngOnInit(): void {
 this.categories$=this.categoryService.getAllCategory();
  
  
  }

}

