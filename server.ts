import { Server } from "socket.io";

const io = new Server(5000, {
    cors: {
        origin: ["http://localhost:3000"],
    },
});

io.on("connection", (socket) => {
    // console.log(socket.id);
    socket.on("send-message", (message, room) => {
        if (room) {
            socket.to(room).emit("receive-message", message);
        } else {
            socket.broadcast.emit("receive-message", message);
        }
    });

    socket.on("join-room", (room) => {
        socket.join(room);
    });
});
