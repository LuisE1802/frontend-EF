import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FacultyList } from './components/faculties/faculty-list/faculty-list';
import { HttpClientModule, provideHttpClient, withInterceptors } from '@angular/common/http';
import { MaterialModule } from './modules/material/material-module';
import { AddEditFaculty } from './components/faculties/add-edit-faculty/add-edit-faculty';
import { ConfirmationDelete } from './components/confirmations/confirmation-delete/confirmation-delete';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { StudentList } from './components/students/student-list/student-list';
import { AddEditStudent } from './components/students/add-edit-student/add-edit-student';
import { Home } from './components/home/home';
import { Header } from './components/header/header';
import { CrudStudentCourse } from './components/students/crud-student-course/crud-student-course';
import { Login } from './components/login/login';
import { autorizacionInterceptor } from './interceptors/autorizacion-interceptor';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MajorReport } from './components/majors/major-report/major-report';


@NgModule({
  declarations: [
    App,
    FacultyList,
    AddEditFaculty,
    ConfirmationDelete,
    StudentList,
    AddEditStudent,
    Home,
    Header,
    CrudStudentCourse,
    Login,
    MajorReport
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    NgxChartsModule,
    BrowserAnimationsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideNativeDateAdapter(),
    provideHttpClient(
      withInterceptors([autorizacionInterceptor])
    )
  ],
  bootstrap: [App]
})
export class AppModule { }
