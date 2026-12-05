import { Request, Response } from 'express';
import { getAll, add } from '../services/customers.service';
import { NewCustomer } from '../types/customer';


export async function getAllCustomers(req: Request, res: Response) {
	try {
		const customers = await getAll();
		const total = customers.length;

		res
			.set('Content-Range', `customers 0-${total - 1}/${total}`)
			.set('Access-Control-Expose-Headers', 'Content-Range')
			.status(200)
			.json(customers);
	} catch (error) {

		console.error('Error in getAllCustomers controller:', error);
		res.status(500).json({ message: 'Failed to get all customers' });
	}
};

export async function addCustomer(req: Request<{}, {}, NewCustomer>, res: Response) {
	try {
		const newCustomer = req.body;
		const result = await add(newCustomer);

		if (result.success) {
			res
				.status(200)
				.json(result);
		} else {
			res.status(400).json(result);
		}

	} catch (error) {
		console.error('Error in addCustomer controller:', error);
		res.status(500).json({ message: 'Failed to add customer' });
	}
};
