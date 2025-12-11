import { ConfirmationDelete } from './../../confirmations/confirmation-delete/confirmation-delete';
import { Component } from '@angular/core';
import { FacultyService } from '../../../services/faculty-service';
import { Faculty } from '../../../models/faculty';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-faculty-list',
  standalone: false,
  templateUrl: './faculty-list.html',
  styleUrl: './faculty-list.css',
})
export class FacultyList {

  constructor(private facultyService:FacultyService, private dialog:MatDialog, private snack: MatSnackBar){}

  
  dsFacultades=new MatTableDataSource<Faculty>();

  displayedColumns:string[]=['id','name','director','active','foundationDate','logo','actions'];

  ngOnInit(){

    this.CargarLista();
  }

  CargarLista(){
    this.facultyService.getAll().subscribe({
      next:(data:Faculty[])=>{
        
        data.forEach( (faculty:Faculty)=>{
                  faculty.logo = "data:image/jpeg;base64,"+faculty.logo;
              }
            );

        this.dsFacultades = new MatTableDataSource(data);

      },
      error:(err:any)=>{
        console.log(err);
      }
    });
  }

  deleteFaculty(id: number){

    let dialogRef = this.dialog.open(ConfirmationDelete);

    dialogRef.afterClosed().subscribe(
      opcionSeleccionada=>{
        if (opcionSeleccionada) {
            this.facultyService.deleteById(id).subscribe({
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
    this.dsFacultades.filter = filterValue.trim().toLowerCase();
  }

}
