import express, { Request, Response } from "express";
import RabbitMq from "./rabbitmq";

const app = express();
const PORT = 3000;
const rabbitmq = new RabbitMq();

const startConsumer = async () => {
  await rabbitmq.createConnection();
  await rabbitmq.consumeData();
};

startConsumer();

app.get("/get-msg", (req: Request, res: Response) => {
  res.json({ message: "Consumer is running and listening for messages" });
});

app.listen(PORT, () => {
  console.log(`server running on ${PORT}`);
});
