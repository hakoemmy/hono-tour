import { OpenAPIHono } from "@hono/zod-openapi";
import { requestId } from "hono/request-id";
import { logger } from "@/middlewares/logger"
import { AppBindings } from "./types";


export function createRouter(){
 return new OpenAPIHono<AppBindings>({ strict: false });
}

export default function createApp() {
    const app = createRouter()
    app.use(requestId());
    app.use(logger);

    app.notFound((c) => {
        return c.json({ message: "Not Found" }, 404);
    });

    app.onError((err, c) => {
        console.error(`${err}`)
        return c.json({ error: err.message, status: 500 }, 500);
    })

    return app;

}
