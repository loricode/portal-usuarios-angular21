import { inject, Injectable } from "@angular/core";
import { Router } from '@angular/router';
import { Store } from "@ngrx/store";
import { login } from '../state/actions/auth.action';
import { LocalStorageService } from "../../shared/services/utils/local-storage.service";
import { AuthApiRepository } from "../../repositories/auth-api.repository";

@Injectable({ providedIn: 'root' })
export class AuthFacade {

    private router = inject(Router);

    constructor(
        private store: Store,
        private authApi: AuthApiRepository,
        private localStorageService: LocalStorageService
    ) { }

    login(email: string, password: string) {
        this.authApi.login({email, password}).subscribe({
            next: (response) => {
                this.localStorageService.setLogalStorage("token", response.token);
                this.localStorageService.setLogalStorage("userId", response.userId);
                this.store.dispatch(login(response));
                console.log("llego aqui")
                this.router.navigateByUrl('admin', {replaceUrl:true});
            }
        });
    }

}