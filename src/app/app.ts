import { Component, signal } from '@angular/core';
import { SearchBus } from "./search-bus/search-bus";
import { MatDialog, MatDialogModule, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { CreateModal } from './create-modal/create-modal';
import { DeleteModal } from './delete-modal/delete-modal';
import { BusRecord } from './BusRecord.model';
import { EditModal } from './edit-modal/edit-modal';

@Component({
  selector: 'app-root',
  imports: [SearchBus, MatDialogModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('BusApp');

  dialogConfig = new MatDialogConfig();
  createModalDialogRef: MatDialogRef<CreateModal, any> | undefined;
  deleteModalDialogRef: MatDialogRef<DeleteModal, any> | undefined;
  editModalDialogRef: MatDialogRef<EditModal, any> | undefined;
  matDialog: MatDialog;

  constructor(matDialog: MatDialog) {
    this.matDialog = matDialog;
  }

  openCreateModal() {
    this.dialogConfig.id = "createModal";
    this.dialogConfig.height = "500px";
    this.dialogConfig.width = "650px";
    this.createModalDialogRef = this.matDialog.open(CreateModal, this.dialogConfig);
  }

  openDeleteModal() {
    this.dialogConfig.id = "deleteModal";
    this.dialogConfig.height = "500px";
    this.dialogConfig.width = "650px";
    this.deleteModalDialogRef = this.matDialog.open(DeleteModal, this.dialogConfig);
  }

  editEventReceiver(busRecord: BusRecord) {
    console.log("App: editEvent received");
    this.dialogConfig.id = "deleteModal";
    this.dialogConfig.height = "500px";
    this.dialogConfig.width = "650px";
    this.editModalDialogRef = this.matDialog.open(EditModal, this.dialogConfig);
    
    this.editModalDialogRef.componentInstance.editBusForm.controls['routeNumber'].setValue(busRecord.routeNumber);
    this.editModalDialogRef.componentInstance.editBusForm.controls['fare'].setValue(busRecord.fare);
    this.editModalDialogRef.componentInstance.editBusForm.controls['startPoint'].setValue(busRecord.startPoint);
    this.editModalDialogRef.componentInstance.editBusForm.controls['endPoint'].setValue(busRecord.endPoint);

  }

  deleteEventReceiver(busRecord: BusRecord) {
    console.log("App: deleteEvent received");
    this.dialogConfig.id = "deleteModal";
    this.dialogConfig.height = "500px";
    this.dialogConfig.width = "650px";
    this.deleteModalDialogRef = this.matDialog.open(DeleteModal, this.dialogConfig);

    console.log("routeNumber: " + busRecord.routeNumber);
    console.log("fare: " + busRecord.fare);
    console.log("startPoint: " + busRecord.startPoint);
    console.log("endPoint: " + busRecord.endPoint);

    this.deleteModalDialogRef.componentInstance.deleteBusForm.controls['routeNumber'].setValue(busRecord.routeNumber);
    this.deleteModalDialogRef.componentInstance.deleteBusForm.controls['fare'].setValue(busRecord.fare);
    this.deleteModalDialogRef.componentInstance.deleteBusForm.controls['startPoint'].setValue(busRecord.startPoint);
    this.deleteModalDialogRef.componentInstance.deleteBusForm.controls['endPoint'].setValue(busRecord.endPoint);
  }

}

