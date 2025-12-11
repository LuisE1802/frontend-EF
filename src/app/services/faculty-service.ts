import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Faculty } from '../models/faculty';

@Injectable({
  providedIn: 'root'
})
export class FacultyService {
  
  ruta_servidor:string = "http://localhost:8080/upc";
  recurso:string ="faculties";

  constructor(private http:HttpClient){}

  getAll(){                       //http://localhost:8080/upc/faculties
    return this.http.get<Faculty[]>(this.ruta_servidor+"/"+this.recurso);
  }

  getById(id:number){                        //http://localhost:8080/upc/faculties/5
    return this.http.get<Faculty>(this.ruta_servidor+"/"+this.recurso+"/"+id.toString());
  }

  deleteById(id:number){                        //http://localhost:8080/upc/faculties/5
    return this.http.delete<Faculty>(this.ruta_servidor+"/"+this.recurso+"/"+id.toString());
  }

  new(faculty:Faculty){
    return this.http.post<Faculty>(this.ruta_servidor+"/"+this.recurso, faculty);
  }

  edit(faculty:Faculty){
    return this.http.put<Faculty>(this.ruta_servidor+"/"+this.recurso, faculty);
  }

  //faculties/logo/{id}

  updateLogo(id:number, logoFormData:FormData){
    return this.http.put<Faculty>(this.ruta_servidor+"/"+this.recurso+"/"+"logo"+"/"+id.toString(),logoFormData);
  }


}
