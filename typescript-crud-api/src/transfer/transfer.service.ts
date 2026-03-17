// src/transfer/transfer.service.ts
import { db } from '../_helpers/db';
import { Transfer } from './transfer.model';

export const transferService = {
    getAll,
    getById,
    create,
    update,
    delete: _delete,
};

async function getAll(): Promise<Transfer[]> {
    return await db.Transfer.findAll();
}

async function getById(id: number): Promise<Transfer> {
    return await getTransfer(id);
}

async function create(params: {
    fromEmail: string;
    toEmail: string;
    amount: number;
}): Promise<Transfer> {
    const fromUser = await db.User.findOne({ where: { email: params.fromEmail } });
    if (!fromUser) {
        throw new Error('From user not found');
    }
    const toUser = await db.User.findOne({ where: { email: params.toEmail } });
    if (!toUser) {
        throw new Error('To user not found');
    }

    return await db.Transfer.create({
        fromEmail: params.fromEmail,
        toEmail: params.toEmail,
        amount: params.amount,
        status: 'Pending',
        date: new Date(),
    });
}

async function update(
    id: number,
    params: Partial<{
        status: string;
    }>
): Promise<void> {
    const transfer = await getTransfer(id);
    await transfer.update(params);
}

async function _delete(id: number): Promise<void> {
    const transfer = await getTransfer(id);
    await transfer.destroy();
}

async function getTransfer(id: number): Promise<Transfer> {
    const transfer = await db.Transfer.findByPk(id);
    if (!transfer) {
        throw new Error('Transfer not found');
    }
    return transfer;
}
