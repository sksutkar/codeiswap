import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AddCategoryRequest } from '../Models/Add-Category-Request';
import { Observable } from 'rxjs';
import { Category } from '../Models/Category';
import { environment } from 'src/environments/environment';
import { UpdateCategoryRequest } from '../Models/Update-category-request.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryServiceService {

  constructor(private http: HttpClient) { }

  AddCategory(Model: AddCategoryRequest): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/api/Categories`, Model);
  }


  getAllCategory(): Observable<Category[]> {
    return this.http.get<Category[]>(`${environment.apiUrl}/api/Categories`);

  }

  getCategoryById(id: string): Observable<Category> { 
    return this.http.get<Category>(`${environment.apiUrl}/api/Categories/${id}`);
  }

  UpdateCategory(id: string, updateCategoryRequest: UpdateCategoryRequest): Observable<Category> {
    return this.http.put<Category>(`${environment.apiUrl}/api/Categories/${id}`, updateCategoryRequest);
  }

  DeleteCategory(id: string): Observable<Category> {
    return this.http.delete<Category>(`${environment.apiUrl}/api/Categories/${id}`);
  }


}
