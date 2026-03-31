import { Client } from "pg";

export const databaseProvider = [{
    provide: 'DATABASE_CONNECTION',
    useFactory: async() => {
        const client = new Client({
            host: 'localhost',
            port: 5432,
            user: 'postgres',
            password: 'Linux123',
            database: 'ich_db'
        });
        await client.connect();

        return client;
    }
}];