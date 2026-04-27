import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-delete-modal',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './delete-modal.html',
  styleUrl: './delete-modal.css'
})
export class DeleteModal {
  dialogRef: MatDialogRef<DeleteModal>;
  http: HttpClient;
  serverData!: Object | null;
  deleteBusForm: FormGroup;
  message: String = "Click the submit button to delete"
  serverDataArr!: any;

  constructor(dialogRef: MatDialogRef<DeleteModal>, fb: FormBuilder, http: HttpClient) {
    this.dialogRef = dialogRef;
    this.http = http;
    this.serverData = null;

    this.deleteBusForm = fb.group(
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
    let url = "http://localhost/busServer/deleteBus.php?routeNumber=" + formValue.routeNumber

    console.log(formValue);
    console.log(url);

    this.http.delete(url).subscribe(
      {
        next: (res) => {
          console.log(res);
          this.serverData = res;
          this.serverDataArr = JSON.parse(JSON.stringify(res));
          this.message = formValue.routeNumber + " deleted successfully"
        },
        error: (err) => {
          console.log(err);
          this.serverData = err;
        }
      }
    );
  }

  closeModal() {
    this.dialogRef.close();
  }

}
