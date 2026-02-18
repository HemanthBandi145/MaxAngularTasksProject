import { Component, signal, computed, Input, Output, EventEmitter, output } from '@angular/core';

/* type UserType = {
  id: string;
  avatar: string;
  name: string;
}; */

interface UserProps {
  id: string;
  avatar: string;
  name: string;
}

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
/*   @Input({required: true}) id! : string;
  @Input({required: true}) avatar!: string;
  @Input({required: true}) name!: string; */
  @Input({required: true}) user! : UserProps;
  @Output() select = new EventEmitter<string>();
  //select = output<string>();

  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }

  
  onSelectUser() { 
    this.select.emit(this.user.id);
  }
}
