import { OpenAPIHono, RouteConfig, RouteHandler } from "@hono/zod-openapi";
import { Logger } from "pino";

export interface AppBindings {
    Variables: {
        requestId: string;
        logger: Logger;
    };
};

export type AppOpenAPI = OpenAPIHono<AppBindings>;

export type AppRouterHandler<R extends RouteConfig> =  RouteHandler<R, AppBindings>;
