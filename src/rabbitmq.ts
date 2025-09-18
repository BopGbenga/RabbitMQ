import client, { Connection, Channel } from "amqplib";

export default class RabbitMq {
  private channel: any = null;
  private connection: any = null;

  createConnection = async () => {
    try {
      this.connection = await client.connect("ampq://localhost");
      this.channel = await this.connection.createChannel();
      await this.channel.assertQueue("test-queue");
    } catch (error) {
      console.log(error);
    }
  };
  sendData = async (data: string) => {
    await this.channel.sendToQueue(
      "test-Queue",
      Buffer.from(JSON.stringify(data))
    );
    await this.channel.close();
    await this.connection.close();
  };

  consumeData = async () => {
    this.channel.consume("test-queue", (data: any) => {
      console.log(`${Buffer.from(data!.content)}`);
    });
  };
}
