/*import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '@auth0/auth0-angular';
import { switchMap, take } from 'rxjs/operators';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (req.url.includes('http://localhost:3000/api/user-database')) {
      return this.auth.idTokenClaims$.pipe(
        take(1),
        switchMap(token => {
          const authReq = req.clone({
            
            setHeaders: {
              Authorization: `Bearer ${token?.__raw}` 
            }
          });
          console.log(`Bearer ${token?.__raw}`);
          return next.handle(authReq);
        })
      );
    }

    // Für andere URLs wird die Anfrage unverändert weitergeleitet
    return next.handle(req);
  }
}
*/
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '@auth0/auth0-angular';
import { switchMap, take } from 'rxjs/operators';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Erweitere die Liste der ausgeschlossenen URLs um zusätzliche URLs, die ohne Authentifizierung durchgelassen werden sollen
    const excludedUrls = [
      'http://localhost:3000/api/free',
      'http://localhost:3000/api/free2',
       // Füge diese URL hinzu, wenn sie nicht authentifiziert werden soll
    ];

    // Überprüfen, ob die URL der Anfrage in der Liste der ausgeschlossenen URLs enthalten ist
    if (excludedUrls.some(url => req.url.includes(url))) {
      // Anfrage unverändert weiterleiten, wenn sie in der Liste der ausgeschlossenen URLs enthalten ist
      return next.handle(req);
    }

    // Authentifizierungsprozess für alle anderen URLs
    return this.auth.idTokenClaims$.pipe(
      take(1),
      switchMap(token => {
        const authReq = req.clone({
          setHeaders: {
            Authorization: `Bearer ${token?.__raw}`
          }
        });
        console.log(`Bearer ${token?.__raw}`);
        return next.handle(authReq);
      })
    );
  }
}
