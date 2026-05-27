import { redisClient } from "../../config/redis-client.ts";
import { logger } from "../../app.ts";

const getCachedDataFromKey = async (key: string): Promise<any> => {
  try {
    const cached = await redisClient.get(key);
    const json: any[] | null = cached ? JSON.parse(cached) : null;

    if (json) {
      logger.info(`length of json is ${json.length}`);
    }
    logger.info(
      `redis cached data : ${JSON.stringify(
        cached ? JSON.parse(cached) : null,
        null,
        2,
      )}`,
    );
    return json;
  } catch (error) {
    logger.error(`Erron in fetching data from cache : ${error}`);
  }
};

const addDataInCache = async (key: string, data: any) => {
  try {
    await redisClient.SET(key, data);
  } catch (error) {
    logger.error(`Erron in adding data in cache : ${error}`);
  }
};

export default {
  getCachedDataFromKey,
  addDataInCache,
};
