import express, { Request, Response } from "express";
import RabbitMq from "./rabbitmq";
const app = express();
const PORT = 2000;
const rabbitMq = new RabbitMq();

rabbitMq.createConnection();

app.use(express.json());

app.get("get-msg", async (req: Request, res: Response) => {
  const data = "This is a message from provider";
  rabbitMq.sendData(data);
  console.log("message sent to consumer");
});

app.listen(PORT, () => {
  console.log(`server running on ${PORT}`);
});
