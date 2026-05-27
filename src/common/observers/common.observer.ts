import { Queue, QueueEvents } from "bullmq";
import { redisConnection } from "../../config/redis-connection.ts";
import { logger } from "../../app.ts";

interface IJobLogger {
  id: string;
  title: string;
  state: string;
  timeStamp: Date;
  returnValue?: string;
  failedReason?: string;
  stackTrace?: string[];
  attemptsMade?: number;
}
interface IQueueEventData {
  jobId: string;
  returnvalue?: string;
  prev?: string;
  delay?: number;
}

const logJob = async (
  queue: Queue,
  eventData: IQueueEventData,
  state: string,
) => {
  try {
    if (!eventData.jobId) {
      logger.warn(`No JobId found in the event data in observer`);
    } else {
      const job = await queue.getJob(eventData.jobId);
      if (!job) {
        logger.warn(`Job not found in the queue: ${eventData.jobId}`);
      } else {
        const logEntry: IJobLogger = {
          id: job.id || "",
          title: job.name,
          state: state,
          timeStamp: new Date(),
        };
        if (eventData.returnvalue !== undefined) {
          logEntry.returnValue = job.returnvalue;
        }
        if (job.failedReason) {
          logEntry.failedReason = job.failedReason;
        }
        if (job.stacktrace?.length) {
          logEntry.stackTrace = job.stacktrace;
        }
        if (job.attemptsMade !== undefined) {
          logEntry.attemptsMade = job.attemptsMade;
        }
        logger.info({
          message:
            state === "completed"
              ? "Job completed"
              : "Job state update -- " + state,
          ...logEntry,
        });
      }
    }
  } catch (error) {
    logger.error(`Error in observer for ${state} state : ${error}`);
  }
};
export const createObserver = (queueName: string): QueueEvents => {
  const queueEvents = new QueueEvents(queueName, {
    connection: redisConnection,
  });
  const queue = new Queue(queueName, {
    connection: redisConnection,
  });

  queueEvents.on("completed", async (eventData) =>
    logJob(queue, eventData, "completed"),
  );
  queueEvents.on("delayed", async (eventData) =>
    logJob(queue, eventData, "delayed"),
  );
  queueEvents.on("added", async (eventData) =>
    logJob(queue, eventData, "added"),
  );
  queueEvents.on("failed", async (eventData) =>
    logJob(queue, eventData, "failed"),
  );
  queueEvents.on("error", async (error) =>
    logger.error(`Error in job: ${error.toString()}`),
  );
  return queueEvents;
};
