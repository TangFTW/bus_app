import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpResponse } from '@angular/common/http';


@Component({
  selector: 'app-create-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './create-modal.html',
  styleUrl: './create-modal.css'
})

export class CreateModal {
  dialogRef: MatDialogRef<CreateModal>;
  http: HttpClient;
  serverData!: Object | null;
  createBusForm: FormGroup;
  message: String = "Click the submit button to create"

  constructor(dialogRef: MatDialogRef<CreateModal>, fb: FormBuilder, http: HttpClient) {
    this.dialogRef = dialogRef;
    this.http = http;
    this.serverData = null;

    this.createBusForm = fb.group(
      {
        'routeNumber': ['', Validators.required],
        'fare': ['', Validators.required],
        'startPoint': ['', Validators.required],
        'endPoint': ['', Validators.required]
      }
    );

  }

  closeModal() {
    this.dialogRef.close();
  }

  onSubmit(formValue: any): void {
    this.serverData = null;
    let url = "http://localhost/busServer/createBus.php";

    console.log(formValue);
    console.log(url);

    this.http.post<any>(
      url,
      {
        routeNumber: formValue['routeNumber'],
        fare: formValue['fare'],
        startPoint: formValue['startPoint'],
        endPoint: formValue['endPoint']
      }
    ).subscribe({
      next: (res) => {
        this.serverData = res;
        this.message = "Bus Route created successfully"
        this.createBusForm.controls['routeNumber'].setValue("");
        this.createBusForm.controls['fare'].setValue("");
        this.createBusForm.controls['startPoint'].setValue("");
        this.createBusForm.controls['endPoint'].setValue("");
      },
      error: (err) => {
        this.serverData = err;
      }
    });
  }


}
