import { ListRoute } from "./tasks.routes";
import { AppRouterHandler } from "@/lib/types";


export const list: AppRouterHandler<ListRoute> = (c) => {
    
 return c.json({
     tasks: [
         { name: "Task 1", done: false },
         { name: "Task 2", done: true },
     ],
 });
}