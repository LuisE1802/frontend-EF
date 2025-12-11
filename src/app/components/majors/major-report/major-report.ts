import { Component } from '@angular/core';
import { ChartPoint } from '../../../models/chartPoint';
import { MajorService } from '../../../services/major-service';
import { MajorReportDTO } from '../../../models/majorReportDTO';

@Component({
  selector: 'app-major-report',
  standalone: false,
  templateUrl: './major-report.html',
  styleUrl: './major-report.css',
})
export class MajorReport {
  showXAxis = true;
  showYAxis = true;
  gradient = false;
  showLegend = true;
  showXAxisLabel = true;
  xAxisLabel = 'Carreras';
  showYAxisLabel = true;
  yAxisLabel = 'Alumnos';
  dataGrafico:ChartPoint[]=[];
  

  constructor(private majorService:MajorService) {}

  ngOnInit() {
    this.CargaGrafico();
  }

  CargaGrafico(){
    //this.dataGrafico=[];
    this.majorService.getReport().subscribe({
      next:(data:MajorReportDTO[])=>{
          data.forEach(majorDTO => {
            const newCharPoint={
              name:majorDTO.name,
              value: majorDTO.studentsCount
            }
            this.dataGrafico.push(newCharPoint);
          })

          console.log(this.dataGrafico);
      },
              error:(http_error:any)=>{
                console.log(http_error);                  
              }
    })

  }

}
