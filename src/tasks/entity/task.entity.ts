import { BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { User } from "../../user/entity/user.entity";

@Table({ tableName: 'task' })
export class Task extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare title: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false
    })
    declare completed: boolean;

    @ForeignKey(() => User)
    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    declare userId: number;

    @Column({
        type: DataType.STRING
    })
    declare weather: string;

    @BelongsTo(() => User)
    declare user: User;
}