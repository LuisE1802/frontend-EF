import { CanActivateFn } from '@angular/router';
import { UserService } from '../services/user-service';
import { inject } from '@angular/core';

export const autorizarAsistenteGuard: CanActivateFn = (route, state) => {
  let userService=inject(UserService);
  let permisos = userService.getAuthorites();  //"ROLE_ADMIN;ROLE_USER"
    //console.log(permisos);
  
  if (permisos!=null && (permisos.indexOf("ASSIST")>=0 || permisos.indexOf("ADMIN")>=0)) {
    //console.log(permisos);
    return true;
  }

  return false;
};
