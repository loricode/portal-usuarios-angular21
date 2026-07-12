import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CourseData } from '../domain/interfaces/course/course-data.interface';
import { CourseDto } from '../domain/dtos/course.dto';

@Injectable({ providedIn: 'root' })
export class CourseApiRepository {

    private http = inject(HttpClient);

    search(parameter: string): Observable<CourseDto[]> {
        return this.http.get<CourseDto[]>(
            `${environment.apiUrlCore}/Course/Search`,
            {
                params: { parameter }
            }
        );
    }

}