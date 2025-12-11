import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FacultyService } from '../../../services/faculty-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { MajorService } from '../../../services/major-service';
import { StudentService } from '../../../services/student-service';
import { Faculty } from '../../../models/faculty';
import { Major } from '../../../models/major';
import { StudentDTO } from '../../../models/studentDTO';

@Component({
  selector: 'app-add-edit-student',
  standalone: false,
  templateUrl: './add-edit-student.html',
  styleUrl: './add-edit-student.css',
})
export class AddEditStudent {
  addEditForm!:FormGroup;
  studentId:number=0;
  faculties!:Faculty[];
  majors!:Major[];

  constructor (private formBuilder:FormBuilder, 
    private facultyService: FacultyService,
    private majorService: MajorService, private studentService:StudentService,
    private snack: MatSnackBar,
    private router:Router, private activatedRoute: ActivatedRoute
  ){}

  ngOnInit(){
    this.CargarFormulario();
  }

  CargarFacultades(){
     this.facultyService.getAll().subscribe({
      next:(data:Faculty[])=>{
        this.faculties = data;
      },
      error:(err:any)=>{
        console.log(err);
      }
    });
  }


  /*
  //Alternativa
    
  CargarCarreras(){
     const facultyId:number = this.addEditForm.get("facultyId")?.value
     this.majorService.getByFacultyId(facultyId).subscribe({
      next:(data:Major[])=>{
        this.majors = data;
      },
      error:(err:any)=>{
        console.log(err);
      }
    });
  }
  */

  CargarCarreras(event:any){
  
    const facultyId:number = event.value;
    this.majorService.getByFacultyId(facultyId).subscribe({
      next:(data:Major[])=>{
        this.majors = data;
      },
      error:(err:any)=>{
        console.log(err);
      }
    });

  }

  CargarFormulario(){
    this.CargarFacultades();


     this.addEditForm = this.formBuilder.group({
      id: [""],
      name: ["", [Validators.required, Validators.minLength(3)]],
      city: ["", [Validators.required, Validators.minLength(3)]],
      credits:  [""],
      majorId: [""],
      facultyId: [""]
    });     

    //Falta codigo para cuando hay que editar

  }


  Grabar(){

    const studentDTO: StudentDTO = {
      id: this.addEditForm.get("id")?.value,
      name:this.addEditForm.get("name")?.value,
      city:this.addEditForm.get("city")?.value,
      credits:this.addEditForm.get("credits")?.value,
      majorId: this.addEditForm.get("majorId")?.value,
      majorName: ""
    };


    

    if (studentDTO.id>0 && studentDTO.id!=undefined) {

      //Falta el codigo para editar


    } else {
      this.studentService.new(studentDTO).subscribe({
      next:(data:StudentDTO)=>{
          this.snack.open("Se logró registrar el nuevo estudiante con el Id: " + data.id.toString(),"OK",{duration:2000});
          this.router.navigate(["/student-list"]);
      },
      error:(http_error:any)=>{
                this.snack.open("ERROR AL REGISTRAR EL ELEMENTO: " + http_error.error.message,"OK",{duration:5000});
                console.log(http_error);                  
              }
    })
    }


  }




}
