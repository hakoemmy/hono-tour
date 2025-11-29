import { createRoute } from "@hono/zod-openapi";
import zod from "zod";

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
                        schema: zod.object({
                            tasks: zod.array(
                                zod.object({
                                    name: zod.string(),
                                    done: zod.boolean(),
                                })
                            ),
                        }),
                    },
                },
                description: "The List of tasks",
            }
        }
    }
);

export type ListRoute = typeof list;
