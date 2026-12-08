import { BelongsToMany, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { User } from "../../user/entity/user.entity";
import { Role } from "./role.entity";


@Table({ tableName: 'user_has_roles' })
export class UserRole extends Model {
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        primaryKey: true
    })
    @ForeignKey(() => User)
    declare userId: number;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        primaryKey: true
    })
    @ForeignKey(() => Role)
    declare roleId: number;
}