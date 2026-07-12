import { Injectable } from "@angular/core";
import { CourseApiRepository } from "../../repositories/course-api.repository";
import { map } from "rxjs";
import { environment } from "../../../environments/environment";

@Injectable({ providedIn: 'root' })
export class CourseFacade {

    constructor(private courseApi:CourseApiRepository) { }

    search(parameter: string){
        return this.courseApi.search(parameter).pipe(map(course => course.map(x => ({
            ...x,
            imgUrl: environment.apiUrlCore + x.imgUrl
        }))));
    }

}