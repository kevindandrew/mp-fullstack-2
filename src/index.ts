import express from "express";
import swaggerUi from "swagger-ui-express";
import estudiantesRouter from "./routes/estudiantes.js";
import swaggerOutput from "./swagger_output.json" with { type: "json" };
import cors from "cors";

const app = express();
const PORT = process.env.PORT ?? 3000;
app.use(cors());
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerOutput));

app.get("/", (req, res) => {
  res.json({
    status: "Servidor en línea",
    version: "1.0.0",
  });
});

app.use("/api/students", estudiantesRouter);

app.listen(PORT, () => {
  console.log(`[servidor]: Corriendo en http://localhost:${PORT}`);
});
