import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CategoryServiceService } from '../Services/category-service.service';
import { Category } from '../Models/Category';
import { UpdateCategoryRequest } from '../Models/Update-category-request.model';

@Component({
  selector: 'app-edit-category',
  templateUrl: './edit-category.component.html',
  styleUrls: ['./edit-category.component.css']
})
export class EditCategoryComponent implements OnInit ,OnDestroy {
id:string | null = null;
paramsSubscription?:Subscription;
editCategorySubscription?:Subscription;
category?:Category

constructor(private route: ActivatedRoute, private categoryService: CategoryServiceService,private router: Router) { }



  ngOnInit(): void {
   this.paramsSubscription = this.route.paramMap.subscribe({
      next: (params) => {
        this.id = params.get('id');

        if(this.id){
          // Fetch the category details using the id and populate the form for editing
          this.editCategorySubscription = this.categoryService.getCategoryById(this.id).subscribe({
            next:(response)=>{
              this.category = response;
            }
          });
        }
      }
    });
  
  }

  onSubmit(){
     const updateCategoryRequest : UpdateCategoryRequest = {
       name: this.category?.name ?? '',
       urlHandle: this.category?.urlHandle ?? ''
     };

     if(this.id){

      this.categoryService.UpdateCategory(this.id, updateCategoryRequest).subscribe({ 
        next:(response)=>{
          this.router.navigateByUrl('/admin/categories'); // Navigate back to the category list after successful update
        }
      });
     }

  }

  ngOnDestroy(): void {
    this.paramsSubscription?.unsubscribe();
    this.editCategorySubscription?.unsubscribe();
  }

  onDelete(): void {
  if (this.id) {
    this.categoryService.DeleteCategory(this.id)
      .subscribe({
        next: () => {
          this.router.navigateByUrl('/admin/categories');
        },
        error: (err) => {
          console.error('Delete Error:', err);
        }
      });
  }
}

}
