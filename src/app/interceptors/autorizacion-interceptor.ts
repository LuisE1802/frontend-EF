import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { UserService } from '../services/user-service';

export const autorizacionInterceptor: HttpInterceptorFn = (req, next) => {
  
    let userService=inject(UserService);
    const token = userService.getToken();
    if (token) {
      const nuevaReq = req.clone({
        headers:req.headers.set('Authorization',"Bearer "+token)
      })

      return next(nuevaReq);
    }
    return next(req);
};
