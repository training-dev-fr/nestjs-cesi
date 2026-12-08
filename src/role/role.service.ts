import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Role } from './entity/role.entity';

@Injectable()
export class RoleService {
    constructor(
        @InjectModel(Role)
        private readonly roleModel: typeof Role
    ) { }

    create(dto: CreateRoleDto): Promise<Role> {
        return this.roleModel.create({
            label: dto.label,
            code: dto.code
        })
    }

    findAll(): Promise<Role[]> {
        return this.roleModel.findAll();
    }

    async findOne(id: number): Promise<Role> {
        const role = await this.roleModel.findOne({
            where: {
                id: id
            }
        });
        if (!role) {
            throw new NotFoundException("Role introuvable");
        }
        return role;
    }

    async update(id: number, dto: UpdateRoleDto): Promise<Role> {
        let role = await this.findOne(id);
        if (dto.label) {
            role.label = dto.label;
        }
        if (dto.code) {
            role.code = dto.code;
        }
        await role.save();
        return role;
    }

    remove(id: number): void {
        this.roleModel.destroy({
            where: {
                id: id
            }
        });
    }
}
