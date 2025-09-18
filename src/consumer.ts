import express, { Request, Response } from "express";
import RabbitMq from "./rabbitmq";

const app = express();
const PORT = 3000;
const rabbitmq = new RabbitMq();

rabbitmq.createConnection();

app.get("/get-msg", (req: Request, res: Request) => {
  rabbitmq.consumeData();
});

app.listen(PORT, () => {
  console.log(`server running on ${PORT}`);
});
