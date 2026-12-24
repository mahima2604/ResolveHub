import 'dotenv/config';
import mysql from 'mysql2/promise';
export const name=process.env.DB_NAME||'resolvehub';
if(!/^[a-zA-Z0-9_]+$/.test(name))throw Error('Invalid DB_NAME');
export const config={host:process.env.DB_HOST||'localhost',port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER,password:process.env.DB_PASSWORD,timezone:'Z'};
export const pool=mysql.createPool({...config,database:name,connectionLimit:10});
pool.on('connection', c=>c.query("SET time_zone = '+00:00'"));
export const q=async(sql,args=[]) => (await pool.execute(sql,args))[0];
