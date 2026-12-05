export interface Customer {
	id: number;
	session_id: string | null;
	first_name: string;
	last_name: string;
	email: string | null;
	phone: string | null;
	message: string | null;
	acceptence: boolean | null;
}

export type NewCustomer = Omit<Customer, 'id' | 'session_id'>;

export type AddCustomerResult =
	{ success: true, customer: Customer; } |
	{ success: false, message: string; }
