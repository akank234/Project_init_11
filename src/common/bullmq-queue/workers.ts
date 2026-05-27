import { logger } from "../../app.ts";
import { reminderWorker } from "../../reminders/reminders.worker.ts";
import { todoSummaryWorker } from "../../todo-summary/todo.summary.worker.ts";

logger.info("🚀 WORKER PROCESS STARTED");
reminderWorker();

todoSummaryWorker();
