import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { AuthService } from '@auth0/auth0-angular';
import { Observable, switchMap, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // URLs, die keine Authentifizierung erfordern
    const noAuthNeeded = ['/public-info', '/another-public-endpoint'];

    // Überprüfen, ob die angeforderte URL Authentifizierung erfordert
    if (noAuthNeeded.some(url => req.url.includes(url))) {
      return next.handle(req);
    }

    return this.auth.idTokenClaims$.pipe(
      switchMap((tokenClaims) => {
        if (tokenClaims && tokenClaims.__raw) {
          console.log('TOKEN:', tokenClaims.__raw);
          const authReq = req.clone({
            headers: req.headers.set('Authorization', `Bearer ${tokenClaims.__raw}`)
          });
          return next.handle(authReq);
        }
        return next.handle(req);
      }),
      catchError((error) => throwError(() => error))
    );
  }
}

