import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Major } from '../models/major';
import { MajorReportDTO } from '../models/majorReportDTO';

@Injectable({
  providedIn: 'root'
})
export class MajorService {
    
  ruta_servidor:string = "http://localhost:8080/upc";
  recurso:string ="majors";

  constructor(private http:HttpClient){}


  getByFacultyId(facultyId: number){   //http://localhost:8080/upc/majors/faculty/1 
    return this.http.get<Major[]>(this.ruta_servidor+"/"+this.recurso+"/"+"faculty"+"/"+facultyId.toString());
  }

  getReport(){
    return this.http.get<MajorReportDTO[]>(this.ruta_servidor+"/"+this.recurso+"/"+"report");
  }


}
