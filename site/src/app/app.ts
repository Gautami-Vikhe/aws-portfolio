import { Component } from '@angular/core';

interface Project {
  name: string;
  summary: string;
  tech: string[];
  link?: string;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly name = 'Gautami';
  protected readonly role = 'Full-stack developer';
  protected readonly year = new Date().getFullYear();

  
  protected readonly contact = {
    email: 'gautamivikhe09@gmail.com',
    github: 'https://github.com/Gautami-Vikhe',
    linkedin: 'https://www.linkedin.com/in/your-profile'
  };

  protected readonly skills = [
    { group: 'Front end', items: ['Angular', 'TypeScript', 'React', 'HTML & SCSS'] },
    { group: 'Back end', items: ['C#', '.NET', 'REST APIs', 'SQL Server'] },
    { group: 'Cloud & tools', items: ['AWS (learning)', 'Linux', 'Git'] }
  ];

 
  protected readonly projects: Project[] = [
    {
      name: 'Student Management System',
      summary: 'Full-stack app with a .NET API, an Angular front end and a SQL Server database.',
      tech: ['Angular', '.NET', 'SQL Server'],
      link: 'https://github.com/Gautami-Vikhe/StudentManagement'
    },
    {
      name: 'Task Manager',
      summary: 'Task management app built to practise Angular, .NET and SQL, one topic at a time.',
      tech: ['Angular', '.NET', 'SQL'],
      link: 'https://github.com/Gautami-Vikhe/task-manager'
    }
  ];
}