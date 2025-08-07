import { getLogList } from "libs/helpers/errors/getLogs";
import logger from "libs/helpers/errors/logger";

export default async function handler(req, res) {
  const { body, method } = req;

  switch (method) {
    case "GET":
      res
        .status(200)
        .json({ message: "Log Success", data: await getLogList() });
      break;
    case "POST":
      logger.error(JSON.parse(body));
      res.status(200).json({ message: "Log generated" });
      break;
    default:
      res.setHeader("Allow", ["POST", "GET"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
