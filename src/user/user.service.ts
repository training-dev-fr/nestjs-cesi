import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './entity/user.entity';
import { Task } from '../tasks/entity/task.entity';

@Injectable()
export class UserService {
    constructor(
        @InjectModel(User)
        private readonly userModel: typeof User
    ) { }

    create(dto: CreateUserDto): Promise<User> {
        return this.userModel.create({
            email: dto.email,
            password: dto.password
        })
    }

    findAll(): Promise<User[]> {
        return this.userModel.findAll();
    }

    async findOne(id: number): Promise<User> {
        const user = await this.userModel.findOne({
            where: {
                id: id
            },
            include: [Task]
        });
        if (!user) {
            throw new NotFoundException("Utilisateur introuvable");
        }
        return user;
    }

    async update(id: number, dto: UpdateUserDto): Promise<User> {
        let user = await this.findOne(id);
        if (dto.email) {
            user.email = dto.email;
        }
        if (dto.password) {
            user.password = dto.password;
        }
        await user.save();
        return user;
    }

    remove(id: number): void {
        this.userModel.destroy({
            where: {
                id: id
            }
        });
    }
}
