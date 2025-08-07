import { getLogData } from "libs/helpers/errors/getLogs";

export default function handler(req, res) {
  const {
    method,
    query: { filename },
  } = req;

  switch (method) {
    case "GET":
      res.status(200).json({ data: getLogData(filename) });
      break;
    default:
      res.setHeader("Allow", ["GET"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
