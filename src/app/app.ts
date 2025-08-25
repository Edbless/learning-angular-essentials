import { Component } from '@angular/core';
import { mockData } from './mock.data';
import { FamilydataServices} from './familydata.services';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
   imports: [FormsModule]
})
export class App {
  Title = 'My First Angular App';
  Count = 0;

  age: number = 0;
  profession: string = '';
  name: string = '';
  institution: string = '';

  increment() {
    this.Count++;
  }
  decrement() {
    this.Count--;
  }

  familyData = mockData;

  deleteData (id: number)  {
    this.familyData = this.familyData.filter(data => data.id !== id);
  }
  addItem (){
    const newId = this.familyData.length + 1;
    const newItem: FamilydataServices = {
      id: newId,
      age: this.age,
      profession: this.profession,
      name: this.name,
      institution: this.institution
    };
    this.familyData.push(newItem);
    this.age = 0;
    this.profession = '';
    this.name = '';
    this.institution = '';
  }
}
