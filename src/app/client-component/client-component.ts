import { client } from './../client';
import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ClientService } from '../client-service';
@Component({
  selector: 'app-client',
  standalone: false,
  templateUrl: 'client-component.html',
  styleUrl: 'client-component.css',
})
export class ClientComponent implements OnInit {
  formGroupClient: FormGroup;
  client = signal<client[]>([]);

  constructor(private formBuilder: FormBuilder,private service: ClientService) {

    this.formGroupClient= formBuilder.group({
      id: [''],
      name: [''],
      idade: [''],
      cidade: [''],
      telefone: [''],
      email: [''],
    })
  }
  
  ngOnInit(): void {
      this.service.getAllclient().subscribe(
          {
              next: json => this.client.set(json)
          }
      );
  }
  
  save(){
    this.service.save(this.formGroupClient.value).subscribe(
     {
       next: json => {
          this.client.update(clients => [...clients, json]);
          this.formGroupClient.reset();
       }
     }
    );
 }
}

