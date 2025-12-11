import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentService } from '../../../services/student-service';
import { CourseService } from '../../../services/course-service';
import { StudentCourseService } from '../../../services/student-course-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentDTO } from '../../../models/studentDTO';
import { Course } from '../../../models/course';
import { MatTableDataSource } from '@angular/material/table';
import { StudentCourseDTO } from '../../../models/studentCourseDTO';

@Component({
  selector: 'app-crud-student-course',
  standalone: false,
  templateUrl: './crud-student-course.html',
  styleUrl: './crud-student-course.css',
})
export class CrudStudentCourse {

  studentId:number=0;
  //studentForm!:FormGroup; // Alternativa usando FormGroup
  //studentDTO!:StudentDTO; // Alternativa sin usar FormGroup

  studentDTO:StudentDTO={id:0, name:"", city:"",credits:0,majorId:0,majorName:""}; // Alternativa sin usar FormGroup

  addEditForm!:FormGroup;
  courses!:Course[];
  dsEstudiantesCursos=new MatTableDataSource<StudentCourseDTO>(); 
  displayedColumns:string[]=['id','courseId','courseName','academicTerm','grade','actions'];

  constructor (private formBuilder:FormBuilder,     
    private studentService:StudentService,
    private courseService:CourseService,
    private studentCourseService:StudentCourseService,
    private snack: MatSnackBar,
    private router:Router, private activatedRoute: ActivatedRoute
  ){}


  ngOnInit(){

    this.CargarFormulario();
  }


  CargarEstudiante(){

    this.studentId = parseInt(this.activatedRoute.snapshot.params["id"]);
    if (this.studentId>0 && this.studentId!=undefined) {
        this.studentService.getById(this.studentId).subscribe({
          next:(data:StudentDTO)=>{
              // Alternativa si usar FormGroup
              this.studentDTO={
                id:this.studentId,
                name:data.name,
                city:data.city,
                credits:data.credits,
                majorId:data.majorId,
                majorName:data.majorName
              }

// Alternativa usando FormGroup
/*
              this.studentForm.get("id")?.setValue(data.id);
              this.studentForm.get("name")?.setValue(data.name);
              this.studentForm.get("majorName")?.setValue(data.majorName);
              */
          }
        })
    }

  }

  CargarCursos(){
    this.courseService.getAll().subscribe({
      next:(data:Course[])=>{
          this.courses=data;
      }
    })
  }

  CargarFormulario(){
    /*
    this.studentForm = this.formBuilder.group({
      id: [""],
      name: ["" ],
      majorName: [""] 
    });  
  */
    this.CargarEstudiante();

    this.addEditForm = this.formBuilder.group({
      courseId: [""],
      studentId: [""],
      grade: ["", [Validators.required]],
      academicTerm:["", [Validators.required]]
    });

    this.CargarCursos();
    this.CargarEstudiantesCursos();

  }

  CargarEstudiantesCursos(){
      this.studentCourseService.getByStudentId(this.studentId).subscribe({
      next:(data:StudentCourseDTO[])=>{
        this.dsEstudiantesCursos = new MatTableDataSource(data);
      },
      error:(err:any)=>{
        console.log(err);
      }
    });
  }

  deleteStudentCourse(id:number){
      console.log("Test "+id.toString());

      this.studentCourseService.deleteById(id).subscribe({
              next:()=>{
                this.CargarEstudiantesCursos();
              },
              error:(http_error:any)=>{
                this.snack.open("ERROR AL ELIMINAR EL ELEMENTO: " + http_error.error.message,"OK",{duration:5000});
                console.log(http_error);                  
              }
            });
  }


  RegistrarCurso(){

    const studentCourseDTO: StudentCourseDTO = {
      id: this.addEditForm.get("id")?.value,
      courseId: this.addEditForm.get("courseId")?.value,
      courseName:"",
      studentId: this.studentId,
      studentName:"",      
      academicTerm:this.addEditForm.get("academicTerm")?.value,
      grade:this.addEditForm.get("grade")?.value
    };


    this.studentCourseService.new(studentCourseDTO).subscribe({
      next:(data:StudentCourseDTO)=>{
          this.CargarEstudiantesCursos();
          //this.snack.open("Se logró registrar el curso para el estudiante con el Id: " + data.id.toString(),"OK",{duration:2000});          
      },
      error:(http_error:any)=>{
                this.snack.open("ERROR AL REGISTRAR EL ELEMENTO: " + http_error.error.message,"OK",{duration:5000});
                console.log(http_error);                  
              }
    })

  }
}
