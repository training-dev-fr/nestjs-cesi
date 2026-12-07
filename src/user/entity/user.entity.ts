import { Column, DataType, Model, Table } from "sequelize-typescript";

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
}