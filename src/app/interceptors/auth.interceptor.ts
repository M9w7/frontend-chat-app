import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '@auth0/auth0-angular';
import { switchMap, take } from 'rxjs/operators';
import { environment } from '@environments/environment';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    const excludedUrls = environment.excludedJwtUrls;
    if (excludedUrls.some(url => req.url.includes(url))) {
      return next.handle(req);
    }

    return this.auth.idTokenClaims$.pipe(
      take(1),
      switchMap(token => {
        const authReq = req.clone({
          setHeaders: {
            Authorization: `Bearer ${token?.__raw}`
          }
        });
        // console.log(`Bearer ${token?.__raw}`);
        return next.handle(authReq);
      })
    );
  }
}
