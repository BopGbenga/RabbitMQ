import client from "amqplib";

export default class RabbitMq {
  private channel: any = null;
  private connection: any = null;

  createConnection = async () => {
    try {
      this.connection = await client.connect("amqp://localhost");
      this.channel = await this.connection.createChannel();
      await this.channel.assertQueue("test-queue");
      console.log(" RabbitMQ connected");
    } catch (error) {
      console.log(" Connection error:", error);
    }
  };

  sendData = async (data: string) => {
    if (!this.channel) {
      throw new Error("Channel not initialized");
    }
    await this.channel.sendToQueue(
      "test-queue",
      Buffer.from(JSON.stringify(data))
    );
    console.log(" Message sent to queue");
  };

  consumeData = async () => {
    if (!this.channel) {
      throw new Error("Channel not initialized");
    }

    this.channel.consume("test-queue", (data: any) => {
      if (data) {
        const message = JSON.parse(data.content.toString());
        console.log("Received:", message);
        this.channel.ack(data);
      }
    });
    console.log("Consumer is listening for messages...");
  };
}
