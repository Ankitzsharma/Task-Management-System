import { Router } from 'express';
import * as taskController from './tasks.controller';
import { validate } from '../middlewares/validate';
import { protect } from '../middlewares/auth';
import { createTaskSchema, updateTaskSchema } from './tasks.schema';

const router = Router();

router.use(protect);

router.get('/', taskController.getTasks);
router.post('/', validate(createTaskSchema), taskController.createTask);
router.get('/:id', taskController.getTask);
router.patch('/:id', validate(updateTaskSchema), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);
router.patch('/:id/toggle', taskController.toggleTaskStatus);

export default router;
