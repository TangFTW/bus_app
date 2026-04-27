import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef } from '@angular/material/dialog';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpResponse } from '@angular/common/http';

@Component({
  selector: 'app-edit-modal',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './edit-modal.html',
  styleUrl: './edit-modal.css'
})
export class EditModal {
  dialogRef: MatDialogRef<EditModal>;
  http: HttpClient;
  serverData!: Object | null;
  editBusForm: FormGroup;
  message: String = "Click the submit button to update"

  constructor(dialogRef: MatDialogRef<EditModal>, fb: FormBuilder, http: HttpClient) {
    this.dialogRef = dialogRef;
    this.http = http;
    this.serverData = null;

    this.editBusForm = fb.group(
      {
        'routeNumber': ['', Validators.required],
        'fare': ['', Validators.required],
        'startPoint': ['', Validators.required],
        'endPoint': ['', Validators.required]
      }
    );
  }

  onSubmit(formValue: any): void {
    this.serverData = null;
    let url = "http://localhost/busServer/updateBus.php";
    this.http.put(url,{
      routeNumber: formValue['routeNumber'],
      fare: formValue['fare'],
      startPoint: formValue['startPoint'],
      endPoint: formValue['endPoint']
    }
  )
    .subscribe(
      {
        next: (res) => {
          this.serverData = res;
          this.message = formValue['routeNumber'] + " updated successfully.";
          console.log(res);
        },
        error: (err) => {
          console.log(err);}
      }
    )
  }

  closeModal() {
    this.dialogRef.close();
  }
}
