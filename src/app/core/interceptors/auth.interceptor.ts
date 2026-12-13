import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthCustomService } from '../auth/auth-custom';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const auth = inject(AuthCustomService);
    const token = auth.token;
    
    const isOurApi = req.url.startsWith(environment.apiUri);
    
    if (!token || !isOurApi) {
        return next(req);
    }

    const authReq = req.clone({
        setHeaders: {
            Authorization: `Bearer ${token}`
        }
    });
    
    return next(authReq);
};