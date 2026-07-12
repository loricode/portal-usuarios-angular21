import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { VideoDetailDto, VideoDto } from '../domain/dtos/video.dto';

@Injectable({ providedIn: 'root' })
export class VideoApiRepository {

    private http = inject(HttpClient);

    upload(parameter: FormData): Observable<boolean> {
        return this.http.post<boolean>(`${environment.apiUrlCore}/Video/Upload`, parameter);
    }

    byCourseId(parameter: string): Observable<VideoDto[]> {
        return this.http.get<VideoDto[]>(`${environment.apiUrlCore}/Video/List/${parameter}`);
    }

    listByCourseId(parameter: string): Observable<VideoDetailDto> {
        return this.http.get<VideoDetailDto>(`${environment.apiUrlCore}/Video/ListByCourseId`,
            {
                params: { parameter }
            });
    }

}