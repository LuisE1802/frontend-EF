import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FacultyService } from '../../../services/faculty-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Faculty } from '../../../models/faculty';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-edit-faculty',
  standalone: false,
  templateUrl: './add-edit-faculty.html',
  styleUrl: './add-edit-faculty.css',
})
export class AddEditFaculty {
  addEditForm!:FormGroup;
  facultyId:number=0;

  base64Logo!:any;
  fileLogo!:any;
  rutaLogo:string="";

  constructor (private formBuilder:FormBuilder, private facultyService: FacultyService, private snack: MatSnackBar,
    private router:Router, private activatedRoute: ActivatedRoute
  ){}

  ngOnInit(){
    this.CargarFormulario();
  }


  ActualizaLogo(event:any){
    this.fileLogo = event.target.files[0];
    if (this.fileLogo) {
      this.rutaLogo = this.fileLogo.name;

      const reader:FileReader = new FileReader();
      reader.readAsDataURL(this.fileLogo);
      reader.onload = ()=>{
          this.base64Logo = reader.result as string;
      }

      //this.base64Logo = this.fileLogo.getBytes(); // No existe

    }

  }

  CargarFormulario(){
    this.addEditForm = this.formBuilder.group({
      id: [""],
      name: ["", [Validators.required, Validators.minLength(3)]],
      director: ["", [Validators.required, Validators.minLength(3)]],
      active:  [""],
      foundationDate: [""],
      logo:[""]
    }      
    )

    //Si llega un Id por la ruta entonces debemos cargar esos datos iniciales
    let facultyId: number = parseInt(this.activatedRoute.snapshot.params["id"]);

    if (facultyId>0 && facultyId!=undefined) {

      this.facultyService.getById(facultyId).subscribe({
        next:(data:Faculty)=>{

                  this.addEditForm.get("id")?.setValue(data.id);
                  this.addEditForm.get("name")?.setValue(data.name);
                  this.addEditForm.get("director")?.setValue(data.director);
                  this.addEditForm.get("active")?.setValue(data.active);
                  this.addEditForm.get("foundationDate")?.setValue(data.foundationDate+"T00:00:00");
                  this.base64Logo = "data:image/jpeg;base64,"+ data.logo;
        },
        error:(http_error:any)=>{
                this.snack.open("ERROR AL CARGAR EL ELEMENTO: " + http_error.error.message,"OK",{duration:5000});
                console.log(http_error);                  
              }
      })

      
    }



  }



  GrabarLogo(){
    const logoFormData:FormData = new FormData();
    logoFormData.append("logo",this.fileLogo,this.rutaLogo);
    this.facultyService.updateLogo(this.facultyId,logoFormData).subscribe({
      next:()=>{},   
      error:(http_error:any)=>{
                this.snack.open("ERROR AL ACTUALIZAR EL LOGO: " + http_error.error.message,"OK",{duration:5000});
                console.log(http_error);                  
              }
      })

  }




  Grabar(){
    
    if (this.addEditForm.valid) {

      const faculty: Faculty = {
          id: this.addEditForm.get("id")?.value,
          name:this.addEditForm.get("name")?.value,
          director:this.addEditForm.get("director")?.value,
          active:this.addEditForm.get("active")?.value,
          foundationDate:this.addEditForm.get("foundationDate")?.value,
          logo:null
        };


        

        if (faculty.id>0 && faculty.id!=undefined) {

          this.facultyService.edit(faculty).subscribe({
          next:(data:Faculty)=>{

                if (this.fileLogo!=null) {
                    this.facultyId = data.id;
                    this.GrabarLogo();
                }

              this.snack.open("Se logró actualiza la facultad con el Id: " + data.id.toString(),"OK",{duration:2000});
              this.router.navigate(["/faculty-list"]);
          },
          error:(http_error:any)=>{
                    this.snack.open("ERROR AL ACTUALIZAR EL ELEMENTO: " + http_error.error.message,"OK",{duration:5000});
                    console.log(http_error);                  
                  }
          })


        } else {
          this.facultyService.new(faculty).subscribe({
          next:(data:Faculty)=>{

                if (this.fileLogo!=null) {
                    this.facultyId = data.id;
                    this.GrabarLogo();
                }




              this.snack.open("Se logró registrar la nueva facultad con el Id: " + data.id.toString(),"OK",{duration:2000});
              this.router.navigate(["/faculty-list"]);
          },
          error:(http_error:any)=>{
                    this.snack.open("ERROR AL REGISTRAR EL ELEMENTO: " + http_error.error.message,"OK",{duration:5000});
                    console.log(http_error);                  
                  }
        })
        }

    }
    




    
  }

}
