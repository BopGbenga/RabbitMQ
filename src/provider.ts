import express, { Request, Response } from "express";
import RabbitMq from "./rabbitmq";

const app = express();
const PORT = 2000;
const rabbitMq = new RabbitMq();

app.use(express.json());

const initProvider = async () => {
  await rabbitMq.createConnection();
};

initProvider();

app.get("/send-msg", async (req: Request, res: Response) => {
  try {
    const data = "This is a message from provider";
    await rabbitMq.sendData(data);
    console.log("message sent to consumer");
    res.json({ success: true, message: "Message sent!" });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({ error: "Failed to send message" });
  }
});

app.listen(PORT, () => {
  console.log(`server running on ${PORT}`);
});
