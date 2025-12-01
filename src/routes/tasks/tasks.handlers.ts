import db from "@/db";
import { CreateRoute, ListRoute } from "./tasks.routes";
import { AppRouterHandler } from "@/lib/types";
import { tasksTable, selectTasksSchema, insertTasksSchema } from "@/db/schema";


export const list: AppRouterHandler<ListRoute> = async (c) => {
    const tasks = await db.query.tasksTable.findMany();
    return c.json({
        tasks
    });
}

export const create: AppRouterHandler<CreateRoute> = async (c) => {
    const body = c.req.valid('json');
    
    const [insertedTask] = await db.insert(tasksTable).values(body).returning();
    
    return c.json(insertedTask);
}
