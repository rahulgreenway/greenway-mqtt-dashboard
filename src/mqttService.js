
import mqtt from "mqtt";

let client = null;

export function connectMQTT({ deviceId, onMessage, onStatus }) {
  const topic = "greenway/rpi/pzem/data";

  client = mqtt.connect("wss://broker.hivemq.com:8884/mqtt", {
    clientId: "WEB_" + Math.random().toString(16).slice(2),
    clean: true,
    reconnectPeriod: 2000
  });

  client.on("connect", () => {
    onStatus("connected");
    client.subscribe(topic, { qos: 1 });
  });

  client.on("message", (_, payload) => {
    try {
      const data = JSON.parse(payload.toString());
      if (!deviceId || data.deviceId === deviceId) {
        onMessage(data);
      }
    } catch {}
  });

  client.on("close", () => onStatus("disconnected"));
  client.on("error", () => onStatus("error"));
}

export function disconnectMQTT() {
  if (client) {
    client.end(true);
    client = null;
  }
}
