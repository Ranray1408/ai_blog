import 'dotenv/config';

function required(name: string): string {
	const value = process.env[name];

	if (!value) {
		throw new Error(`Missing environment variable: ${name}`);
	}

	return value;
}

export const config = {
	port: Number(required('PORT_SERVER')),
	serverUrl: required('SERVER_URL'),
	db: {
		host: required('DB_HOST'),
		user: required('DB_USER'),
		password: required('DB_PASSWORD'),
		name: required('DB_NAME'),
		port: Number(required('DB_PORT')),
	},
};
