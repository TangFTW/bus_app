import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { BusRecord } from '../BusRecord.model';

@Component({
  selector: 'app-search-bus',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './search-bus.html',
  styleUrl: './search-bus.css'
})

export class SearchBus {
  @Input() public searchType!: string;
  @Output() deleteEvent = new EventEmitter<BusRecord>();
  @Output() editEvent = new EventEmitter<BusRecord>();
  searchBusForm: FormGroup;
  http: HttpClient;
  serverData!: Object | null;
  serverDataArr!: any;
  busRecord!: BusRecord;

  constructor(fb: FormBuilder, http: HttpClient) {
    this.http = http;
    this.searchBusForm = fb.group(
      {
        'searchKey': ['', Validators.required]
      }
    );
  }

  onSubmit(formValue: any): void {
    this.serverData = null;
    let url = "/bus/";;
    url += this.searchType.replace(/\s/g, "");
    url += "/";
    url += formValue['searchKey']

    //url += this.searchType.replace(/\s/g, "");
    //url += ".php?searchKey=";
    //url += formValue['searchKey']

    this.http.get(url).subscribe(
      {
        next: (res) => {
          console.log(res);
          this.serverData = res;
          this.serverDataArr = JSON.parse(JSON.stringify(res));
        },
        error: (err) => {
          console.log(err);
          this.serverData = err;
        }
      }
    );
  }

  deleteButtonHandler(bus: BusRecord) {
    console.log(bus.routeNumber);
    this.busRecord = bus;
    this.deleteEvent.emit(this.busRecord);
  }

  editButtonHandler(bus: BusRecord) {
    this.editEvent.emit(bus);
  }


}
