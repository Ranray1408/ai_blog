import pool from '../db';
import { v4 } from 'uuid';
import { AddCustomerResult, Customer, NewCustomer } from '../types/customer';

export async function getAll(): Promise<Customer[]> {
	const result = await pool.query<Customer>('SELECT * FROM customers ORDER BY id');
	return result.rows;
};

export async function add(customer: NewCustomer): Promise<AddCustomerResult> {
	const { first_name, last_name, email, phone, message, acceptence } = customer;


	const exists = await pool.query('SELECT * FROM customers WHERE email = $1', [email]);
	if (exists.rows.length > 0) {
		return {
			success: false,
			message: 'User with this email already exists.',
		};
	}

	const session_id = v4();

	const result = await pool.query<Customer>(
		`INSERT INTO customers (first_name, last_name, email, phone, message, acceptence, session_id)
		VALUES ($1, $2, $3, $4, $5, $6, $7)
     	RETURNING *`,
		[first_name, last_name, email, phone, message, acceptence, session_id]
	);

	return { success: true, customer: result.rows[0] };
};
