
import { Room } from "colyseus";
import { schema, t } from "@colyseus/schema";

const Player = schema({
  x: t.number().default(0),
  y: t.number().default(0)
});

const MyRoomState = schema({
  players: t.map(Player)
});

export class MyRoom extends Room {
  maxClients = 4;

  onCreate() {
    this.setState(new MyRoomState());

    this.onMessage("move", (client, data) => {
      const player = this.state.players.get(client.sessionId);
      if (!player) return;

      if (typeof data.x === "number") player.x = data.x;
      if (typeof data.y === "number") player.y = data.y;
    });
  }

  onJoin(client) {
    this.state.players.set(client.sessionId, new Player());
    console.log("Jogador entrou:", client.sessionId);
  }

  onLeave(client) {
    this.state.players.delete(client.sessionId);
    console.log("Jogador saiu:", client.sessionId);
  }
}
