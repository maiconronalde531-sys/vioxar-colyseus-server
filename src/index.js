
import { defineServer, defineRoom } from "colyseus";
import { MyRoom } from "./rooms/MyRoom.js";

const port = Number(process.env.PORT) || 2567;

const server = defineServer({
  rooms: {
    vioxar_battle: defineRoom(MyRoom)
  }
});

server.listen(port);

console.log("VIOXAR ROYALE ONLINE na porta:", port);
