import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Course } from '../models/course';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
    
  ruta_servidor:string = "http://localhost:8080/upc";
  recurso:string ="courses";

  constructor(private http:HttpClient){}


  getAll(){                       //http://localhost:8080/upc/courses
    return this.http.get<Course[]>(this.ruta_servidor+"/"+this.recurso);
  }

}
