import { Injectable } from "@angular/core";
import { map } from "rxjs";
import { environment } from "../../../environments/environment";
import { VideoApiRepository } from "../../repositories/video-api.repository";

@Injectable({ providedIn: 'root' })
export class VideoFacade {

    constructor(
        private apiVideo: VideoApiRepository
    ) { }


    byCourseId(courseId: string | null) {
        return this.apiVideo.byCourseId(courseId ?? '').pipe(
            map(videos => videos.map(item => ({ ...item, streamUrl: environment.apiUrlCore + item.streamUrl }))));
    }

    listByCourseId(courseId: string | null) {
        return this.apiVideo.listByCourseId(courseId ?? '').pipe(
            map(item => ({
                titleCourse: item.titleCourse,
                items: item.items.map(x => ({ ...x, streamUrl: environment.apiUrlCore + x.streamUrl }))
            }))
        );
    }

}