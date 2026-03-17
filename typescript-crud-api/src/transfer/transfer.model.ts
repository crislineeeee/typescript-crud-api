// src/transfer/transfer.model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import type { Sequelize } from 'sequelize';

export interface TransferAttributes {
    id: number;
    fromEmail: string;
    toEmail: string;
    amount: number;
    status: string;
    date: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface TransferCreationAttributes
    extends Optional<
        TransferAttributes,
        'id' | 'status' | 'date' | 'createdAt' | 'updatedAt'
    > {}

export class Transfer
    extends Model<TransferAttributes, TransferCreationAttributes>
    implements TransferAttributes {
    public id!: number;
    public fromEmail!: string;
    public toEmail!: string;
    public amount!: number;
    public status!: string;
    public date!: Date;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

export default function (sequelize: Sequelize): typeof Transfer {
    Transfer.init(
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            fromEmail: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            toEmail: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            amount: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false,
            },
            status: {
                type: DataTypes.STRING,
                allowNull: false,
                defaultValue: 'Pending',
            },
            date: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW,
            },
            createdAt: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW,
            },
            updatedAt: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW,
            },
        },
        {
            sequelize,
            modelName: 'Transfer',
            tableName: 'Transfers',
            timestamps: true,
        }
    );

    return Transfer;
}
