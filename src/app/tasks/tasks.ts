import { Component, Input, signal } from '@angular/core';
import { Task } from './task/task';

@Component({
  selector: 'app-tasks',
  imports: [Task],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
 
 @Input({required: true}) userId!: string;
 @Input({required: true}) name!: string;
 tasks = [{
  id: 't1',
  userId: 'u1',
  title: 'Master Angular',
  time: '2024-06-01T09:00:00',
  summary: 'Learn the basics of Angular and build a simple app.'
 },
 {
  id: 't2',
  userId: 'u1',
  title: 'Build a Portfolio',
  time: '2024-06-05T14:00:00',
  summary: 'Create a portfolio website to showcase your projects.'
 }, 
 { 
  id: 't3',
  userId: 'u2',
  title: 'Learn TypeScript',
  time: '2024-06-03T10:00:00',
  summary: 'Understand the fundamentals of TypeScript and its features.'
 },
 {
  id: 't4',
  userId: 'u2',
  title: 'Contribute to Open Source',
  time: '2024-06-10T16:00:00',
  summary: 'Find an open source project and make your first contribution.'
 },
 {
  id: 't5',
  userId: 'u3',
  title: 'Prepare for Interviews',
  time: '2024-06-15T09:00:00',
  summary: 'Review common interview questions and practice coding problems.'
 }
];

getTasksForUser() {
  return this.tasks.filter(tasks => tasks.userId === this.userId);
}

}