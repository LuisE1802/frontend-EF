import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { StudentDTO } from '../models/studentDTO';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  ruta_servidor:string = "http://localhost:8080/upc";
  recurso:string ="students";

  constructor(private http:HttpClient){}

    getAll(){                       //http://localhost:8080/upc/students
      return this.http.get<StudentDTO[]>(this.ruta_servidor+"/"+this.recurso);
    }

    getById(id: number){                       //http://localhost:8080/upc/students/1
      return this.http.get<StudentDTO>(this.ruta_servidor+"/"+this.recurso+"/"+id.toString());
    }


    new(studentDTO:StudentDTO){    //http://localhost:8080/upc/students
      return this.http.post<StudentDTO>(this.ruta_servidor+"/"+this.recurso, studentDTO);
    }

    deleteById(id:number){                        //http://localhost:8080/upc/students/5
      return this.http.delete<StudentDTO>(this.ruta_servidor+"/"+this.recurso+"/"+id.toString());
    }


}
