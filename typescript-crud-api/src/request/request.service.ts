// src/request/request.service.ts
import { db } from '../_helpers/db';
import { Request } from './request.model';

export const requestService = {
    getAll,
    getById,
    create,
    update,
    delete: _delete,
};

async function getAll(): Promise<Request[]> {
    return await db.Request.findAll();
}

async function getById(id: number): Promise<Request> {
    return await getRequest(id);
}

async function create(params: {
    type: string;
    items: Array<{ name: string; qty: number }>;
    employeeEmail: string;
}): Promise<Request> {
    const user = await db.User.findOne({ where: { email: params.employeeEmail } });
    if (!user) {
        throw new Error('User not found');
    }

    return await db.Request.create({
        type: params.type,
        items: params.items,
        employeeEmail: params.employeeEmail,
        status: 'Pending',
        date: new Date(),
    });
}

async function update(
    id: number,
    params: Partial<{
        type: string;
        items: Array<{ name: string; qty: number }>;
        status: string;
    }>
): Promise<void> {
    const req = await getRequest(id);

    const updateValues: any = { ...params };

    await req.update(updateValues);
}

async function _delete(id: number): Promise<void> {
    const req = await getRequest(id);
    await req.destroy();
}

async function getRequest(id: number): Promise<Request> {
    const req = await db.Request.findByPk(id);
    if (!req) {
        throw new Error('Request not found');
    }
    return req;
}
