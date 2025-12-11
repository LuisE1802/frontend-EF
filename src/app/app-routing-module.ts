import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FacultyList } from './components/faculties/faculty-list/faculty-list';
import { AddEditFaculty } from './components/faculties/add-edit-faculty/add-edit-faculty';
import { StudentList } from './components/students/student-list/student-list';
import { AddEditStudent } from './components/students/add-edit-student/add-edit-student';
import { Home } from './components/home/home';
import { CrudStudentCourse } from './components/students/crud-student-course/crud-student-course';
import { Login } from './components/login/login';
import { autorizarLogeadoGuard } from './guards/autorizar-logeado-guard';
import { autorizarAdminGuard } from './guards/autorizar-admin-guard';
import { autorizarAsistenteGuard } from './guards/autorizar-asistente-guard';
import { MajorReport } from './components/majors/major-report/major-report';

const routes: Routes = [
  {path:"", component:Login},  
  {path:"login", component:Login},    
  {path:"home", component:Home,canActivate:[autorizarLogeadoGuard]},
  {path:"faculty-list", component:FacultyList, canActivate:[autorizarAsistenteGuard]},
  {path:"faculty-add", component:AddEditFaculty, canActivate:[autorizarAdminGuard]},
  {path:"faculty-edit/:id", component:AddEditFaculty, canActivate:[autorizarAdminGuard]},
  {path:"student-list", component:StudentList},
  {path:"student-add", component:AddEditStudent},
  {path:"student-course-crud/:id", component:CrudStudentCourse},
  {path:"major-report", component:MajorReport}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
