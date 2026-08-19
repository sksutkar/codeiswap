import { Component, OnDestroy } from '@angular/core';
import { AddCategoryRequest } from '../Models/Add-Category-Request';
import { CategoryServiceService } from '../Services/category-service.service';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-category',
  templateUrl: './add-category.component.html',
  styleUrls: ['./add-category.component.css']
})
export class AddCategoryComponent implements OnDestroy {


  Model: AddCategoryRequest;

 private AddCategorySubscription?:Subscription; 

  constructor(private categoryService: CategoryServiceService ,private Router:Router) { 
    this.Model = {
      name: '',
      urlHandle: ''
    };
  }
 


  onSubmit(){
      this.AddCategorySubscription = this.categoryService.AddCategory(this.Model)
    .subscribe({
        next: (response) => { 
         this.Router.navigateByUrl('/admin/categories');
        }
    })
  }



   ngOnDestroy(): void {
   this.AddCategorySubscription?.unsubscribe(); 
  }


}