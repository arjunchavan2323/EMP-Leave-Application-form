import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'EMP-Leave-Application-form';

  @ViewChild('Employeeform') Employeeform!:NgForm
  onsubmit(){
   if(this.Employeeform.invalid){
this.Employeeform.form.markAllAsTouched()
   }else{
    this.Employeeform.reset()
   }


  }



  LeaveArr=[
    "Casual Leave",
     "Sick Leave",
     "Earned Leave",
     "Annual Leave",
     "Maternity Leave",
     "Unpaid Leave",
     "Study Leave",
     "Emergency Leave"
  ]
}
