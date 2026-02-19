import { Component, Input } from '@angular/core';

type TaskType = {
  id: string;
  userId: string;
  title: string;
  time: string;
  summary: string;
}

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input({required : true}) task!: TaskType;
}
