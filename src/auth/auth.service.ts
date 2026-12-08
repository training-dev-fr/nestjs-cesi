import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '../user/entity/user.entity';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import * as argon2 from 'argon2';
import jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User)
        private readonly userModel: typeof User
    ) { }

    register(user: CreateUserDto): Promise<User> {
        return this.userModel.create({
            email: user.email,
            password: user.password
        })
    }

    async login(user: LoginUserDto): Promise<String> {
        const userData = await this.userModel.unscoped().findOne({
            where: {
                email: user.email
            }
        })
        if (!userData) {
            throw new BadRequestException('Login ou mot de passe incorrect');
        }
        const result = await argon2.verify(userData.password, user.password);
        if(!result){
            throw new BadRequestException('Login ou mot de passe incorrect');
        }
        return jwt.sign({
            id: userData.id
        },process.env.JWT_SECRET!,{expiresIn: '1h'})
    }
}
