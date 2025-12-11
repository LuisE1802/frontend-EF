import { Component } from '@angular/core';
import { StudentService } from '../../../services/student-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { StudentDTO } from '../../../models/studentDTO';
import { ConfirmationDelete } from '../../confirmations/confirmation-delete/confirmation-delete';

@Component({
  selector: 'app-student-list',
  standalone: false,
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList {


  constructor(private studentService:StudentService, private dialog:MatDialog, private snack: MatSnackBar){}

  
  dsEstudiantes=new MatTableDataSource<StudentDTO>();

  displayedColumns:string[]=['id','name','city','credits','majorName','actions'];

  ngOnInit(){

    this.CargarLista();
  }

  CargarLista(){
    this.studentService.getAll().subscribe({
      next:(data:StudentDTO[])=>{
        this.dsEstudiantes = new MatTableDataSource(data);
      },
      error:(err:any)=>{
        console.log(err);
      }
    });
  }

  deleteStudent(id: number){

    let dialogRef = this.dialog.open(ConfirmationDelete);

    dialogRef.afterClosed().subscribe(
      opcionSeleccionada=>{
        if (opcionSeleccionada) {
            this.studentService.deleteById(id).subscribe({
              next:()=>{
                this.CargarLista();
              },
              error:(http_error:any)=>{
                this.snack.open("ERROR AL ELIMINAR EL ELEMENTO: " + http_error.error.message,"OK",{duration:5000});
                console.log(http_error);                  
              }
            });
        }
      }
    )
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dsEstudiantes.filter = filterValue.trim().toLowerCase();
  }




}
