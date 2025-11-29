import { AppOpenAPI } from "./types";
import packageJson from '../../package.json';
import { Scalar } from "@scalar/hono-api-reference";

export default function configureOpenAPI(app: AppOpenAPI) {
  app.doc("/openapi", {
    openapi: "3.0.0",
    info: {
      title: "Hono Tour",
      version: packageJson.version,
      description: "Hono Tour with OpenAPI Documentation",
    },
  }),

    app.get('/docs', Scalar(
      {
        url: '/openapi',
        theme: 'kepler',
        layout: 'classic'
      }
    ))
}