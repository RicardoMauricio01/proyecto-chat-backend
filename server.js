// Este archivo principal une todas las capas del backend y configura Socket.IO.

require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const authRoutes = require("./routes/authRoutes");
const roomRoutes = require("./routes/roomRoutes");
const messageRoutes = require("./routes/messageRoutes");
const messageController = require("./controllers/messageController");

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ mensaje: "Servidor del chat funcionando" });
});

app.use("/api", authRoutes);
app.use("/api/salas", roomRoutes);
app.use("/api", messageRoutes);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

messageController.setSocketServer(io);

io.on("connection", (socket) => {
  console.log("Usuario conectado por socket:", socket.id);
  messageController.handleSocketConnection(socket);

  socket.on("disconnect", () => {
    console.log("Usuario desconectado:", socket.id);
  });
});

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
