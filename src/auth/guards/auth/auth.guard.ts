import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import jwt from 'jsonwebtoken';
import { IS_PUBLIC_KEY } from '../../decorators/public/public.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector){}
  canActivate(context: ExecutionContext): boolean {

     const isPublic = this.reflector.getAllAndOverride<string[]>(
          IS_PUBLIC_KEY,
          [
            context.getHandler(),
            context.getClass()
          ]
        )

        if(isPublic){
          return true;
        }


    const request = context.switchToHttp().getRequest();
    const authorization = request.headers.authorization;

    if(!authorization){
      throw new UnauthorizedException("Token manquant");
    }

    const [type, token] = authorization.split(' ');

    if(type.toLowerCase() !== 'bearer' || !token){
      throw new UnauthorizedException("Token invalide");
    }

    try{
      const payload = jwt.verify(token, process.env.JWT_SECRET!);

      request.user = payload;
      return true;
    }catch{
      throw new UnauthorizedException("Token invalide");
    }
  }
}
