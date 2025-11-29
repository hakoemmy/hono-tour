import { createRoute } from "@hono/zod-openapi";
import { createRouter } from "@/lib/create-app";
import z from "zod";


const router = createRouter()
.openapi(
    createRoute({
        tags: ["Index"],
        method: "get",
        path: "/",
        responses: {
            200: {
                content: {
                   'application/json': {
                       schema: z.object({ message: z.string() }),
                   },
                },
                description: "Hono Tour API Index",
            }
        }
    }),
    async (c) => {
        return c.json({ message: "Welcome to the Hono Tour API!" });
    }
);

export default router;