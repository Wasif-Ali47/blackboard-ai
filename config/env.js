import dotenv from "dotenv";

dotenv.config();

export const PORT = process.env.PORT || 8000;

export const NODE_ENV = process.env.NODE_ENV || "development";

// Database
export const DB_NAME = process.env.DB_NAME;
export const DB_USER = process.env.DB_USER;
export const DB_PASSWORD = process.env.DB_PASSWORD;
export const DB_HOST = process.env.DB_HOST;
export const DB_PORT = process.env.DB_PORT || 3306;
export const INSTANCE_CONNECTION_NAME = process.env.INSTANCE_CONNECTION_NAME;

// JWT
export const JWT_SECRET = process.env.JWT_SECRET || process.env.SECRET_KEY;
export const JWT_EXPIRES = process.env.JWT_EXPIRES || "1h";