import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Module } from '../domain/models/module/module.model';

@Injectable({providedIn:'root'})
export class UserApiRepository {

    private http = inject(HttpClient);

    validate(): Observable<any> {
        return this.http.get(`${environment.apiUrlCore}/user/validate`);
    }

     getModules(userId:string): Observable<Module[]> {
        return this.http.get<Module[]>(`${environment.apiUrlSecurity}/user/module/${userId}`);
    }
}