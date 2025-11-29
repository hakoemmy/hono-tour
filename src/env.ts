import { z } from 'zod';
import { config } from 'dotenv';
import { expand } from 'dotenv-expand';

expand(config());

const EnvSchema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
    PORT: z.string().default('9999'),
    DATABASE_URL: z.string().url(),
});

export type Env = z.infer<typeof EnvSchema>;
let env: Env;

 try{
   env = EnvSchema.parse(process.env);
 }catch (e){
    const error = e as z.ZodError;
    console.error('❌ Invalid environment variables:');
    console.log(error.flatten().fieldErrors);
    process.exit(1);
 }

export default env;


