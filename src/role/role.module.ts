import { Module } from '@nestjs/common';
import { RoleService } from './role.service';
import { RoleController } from './role.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Role } from './entity/role.entity';
import { UserRole } from './entity/user-role.entity';

@Module({
  imports: [
    SequelizeModule.forFeature([Role, UserRole])
  ],
  controllers: [RoleController],
  providers: [RoleService],
})
export class RoleModule {}
