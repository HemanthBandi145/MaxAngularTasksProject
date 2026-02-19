import { Component, signal, computed, Input, Output, EventEmitter, output } from '@angular/core';
import { UserProps } from './user.model';


@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input({required: true}) user! : UserProps;
  @Output() select = new EventEmitter<string>();

  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }

  
  onSelectUser() { 
    this.select.emit(this.user.id);
  }
}
