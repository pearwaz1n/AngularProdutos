import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { client } from '../client';
@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: 'client-component.html',
  styleUrl: 'client-component.css',
})
export class ClientComponent {
  formGroupClient: FormGroup;
  client: client[] = [];

  constructor(private formBuilder: FormBuilder) {

    this.formGroupClient= formBuilder.group({
      id: [''],
      name: [''],
      idade: [''],
      cidade: [''],
      telefone: [''],
      email: [''],
    })
  }

  save() {
    const { name, idade, cidade, telefone, email } = this.formGroupClient.value;
    
    this.client.push(this.formGroupClient.value);

    this.formGroupClient.reset();

    alert(`
      Produtos Salvos com Sucesso!
     
    `)

    console.log(this.client.length)
  }
}

