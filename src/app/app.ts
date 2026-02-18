import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { User } from "./user/user";
import { Tasks } from "./tasks/tasks";
import { DUMMY_USERS } from './dummy-users';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, User, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('');
  users = DUMMY_USERS;
  selectedUserName = signal<string>(this.users[0].name);
  onSelectUser(id: string) {
    const user = this.users.find(user => user.id === id);
    if (user){
      this.selectedUserName.set(user.name);
    }
    else {
      this.selectedUserName.set('');
    }
  } 
}
