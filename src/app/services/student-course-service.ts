import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { StudentCourseDTO } from '../models/studentCourseDTO';

@Injectable({
  providedIn: 'root'
})
export class StudentCourseService {
      
  ruta_servidor:string = "http://localhost:8080/upc";
  recurso:string ="students_courses";

  constructor(private http:HttpClient){}

    deleteById(id:number){                        //http://localhost:8080/upc/students_courses/5
      return this.http.delete<StudentCourseDTO>(this.ruta_servidor+"/"+this.recurso+"/"+id.toString());
    }

    new(studentCourseDTO:StudentCourseDTO){
      return this.http.post<StudentCourseDTO>(this.ruta_servidor+"/"+this.recurso, studentCourseDTO);
    }

    
      getByStudentId(studentId: number){    //http://localhost:8080/upc/students_courses/student/1
        return this.http.get<StudentCourseDTO[]>(this.ruta_servidor+"/"+this.recurso+"/"+"student"+"/"+studentId.toString());
      }
}
