import { insertTasksSchema, selectTasksSchema, insertTasksOpenAPISchema, selectTasksOpenAPISchema } from "@/db/schema";
import { createRoute } from "@hono/zod-openapi";
import { z } from "@hono/zod-openapi";

const tags = ["Tasks"];

export const list = createRoute(
    {
        tags,
        path: "/tasks",
        method: "get",
        responses: {
            200: {
                content: {
                    'application/json': {
                        schema: z.object({
                            tasks: z.array(selectTasksOpenAPISchema),
                        }),
                    },
                },
                description: "The List of tasks",
            }
        }
    }
);

export const create = createRoute(
    {
        tags,
        path: "/tasks",
        method: "post",
        request: {
            body: {
                content: {
                    'application/json': {
                        schema: insertTasksOpenAPISchema,
                    },
                },
                description: "The task to create",
                required: true
            }
        },
        responses: {
            200: {
                content: {
                    'application/json': {
                        schema: selectTasksOpenAPISchema,
                    },
                },
                description: "The created task",
            }
        }
    }
);

export type ListRoute = typeof list;
export type CreateRoute = typeof create;

