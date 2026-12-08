import { BeforeCreate, BeforeUpdate, BelongsToMany, Column, DataType, DefaultScope, HasMany, Model, Table } from "sequelize-typescript";
import { Task } from "../../tasks/entity/task.entity";
import * as argon2 from "argon2";
import { UserRole } from "../../role/entity/user-role.entity";
import { Role } from "../../role/entity/role.entity";


@DefaultScope(() => ({
    attributes: {
        exclude: ['password']
    }
}))
@Table({ tableName: 'user' })
export class User extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare email: string;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare password: string;

    @BeforeCreate
    @BeforeUpdate
    static async hashPassword(user: User) {
        if (user.changed('password')) {
            user.password = await argon2.hash(user.password, {
                type: argon2.argon2id,
                memoryCost: 65536,
                timeCost: 3,
                parallelism: 4
            })
        }
    }

    @HasMany(() => Task)
    declare tasks: Task[];

    @BelongsToMany(() => Role,() => UserRole)
    declare roles: Role[];
}