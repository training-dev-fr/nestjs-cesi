import { BelongsToMany, Column, DataType, Model, Table } from "sequelize-typescript";
import { User } from "../../user/entity/user.entity";
import { UserRole } from "./user-role.entity";


@Table({ tableName: 'role' })
export class Role extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare label: string;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare code: string;

    @BelongsToMany(() => User, () => UserRole)
    declare users: User[];
}