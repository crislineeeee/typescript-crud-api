// src/transfer/transfer.controller.ts
import type { Request, Response, NextFunction } from 'express';
import { Router } from 'express';
import Joi from 'joi';
import { validateRequest } from '../_middleware/validateRequest';
import { transferService } from './transfer.service';

const router = Router();

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', createSchema, create);
router.put('/:id', updateSchema, update);
router.delete('/:id', _delete);

export default router;

function getAll(req: Request, res: Response, next: NextFunction): void {
    transferService
        .getAll()
        .then((items) => res.json(items))
        .catch(next);
}

function getById(req: Request, res: Response, next: NextFunction): void {
    transferService
        .getById(Number(req.params.id))
        .then((item) => res.json(item))
        .catch(next);
}

function create(req: Request, res: Response, next: NextFunction): void {
    transferService
        .create(req.body)
        .then((item) => res.json(item))
        .catch(next);
}

function update(req: Request, res: Response, next: NextFunction): void {
    transferService
        .update(Number(req.params.id), req.body)
        .then(() => res.json({ message: 'Transfer updated' }))
        .catch(next);
}

function _delete(req: Request, res: Response, next: NextFunction): void {
    transferService
        .delete(Number(req.params.id))
        .then(() => res.json({ message: 'Transfer deleted' }))
        .catch(next);
}

function createSchema(req: Request, res: Response, next: NextFunction): void {
    const schema = Joi.object({
        fromEmail: Joi.string().email().required(),
        toEmail: Joi.string().email().required(),
        amount: Joi.number().positive().required(),
    });
    validateRequest(req, next, schema);
}

function updateSchema(req: Request, res: Response, next: NextFunction): void {
    const schema = Joi.object({
        status: Joi.string().valid('Pending', 'Approved', 'Rejected').required(),
    });
    validateRequest(req, next, schema);
}
