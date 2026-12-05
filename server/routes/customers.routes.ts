import { Router } from 'express';
import { getAllCustomers, addCustomer } from '../controllers/customers.controllers';

const router = Router();

router.get('/', getAllCustomers);

router.post('/', addCustomer);

export default router;
