import { Component, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { CourseModel } from '../../../domain/models/course/course.model';
import { CourseFacade } from '../../facades/course.facade';

@Component({
  selector: 'app-home',
  imports: [Navbar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  private router = inject(Router);

  courseFacade = inject(CourseFacade);

  courses = signal<CourseModel[]>([]);

  searchTerm = signal('');

  constructor() {

    let timer: ReturnType<typeof setTimeout>;

    effect(() => {
      const text = this.searchTerm().trim();

      clearTimeout(timer);

      if(text.length < 2) return;

      if (!text) {
        this.courses.set([]);
        return;
      }

      timer = setTimeout(() => {

        this.courseFacade.search(text).subscribe({
          next : (response) => {
            this.courses.set(response);
          }
        })
      }, 500);
    });
  }

  goVideos(courseId:string){
    this.router.navigate(['course', courseId]);
  }

}
