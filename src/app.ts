import createApp from "@/lib/create-app";
import configureOpenAPI from "@/lib/configure-openapi";
import index from "@/routes/index.route";
import tasks from "@/routes/tasks/tasks.index";

const app = createApp();
configureOpenAPI(app);

const routes = [
 index, tasks
]

routes.forEach((router) => {
    app.route('/', router);
})

export default app;
