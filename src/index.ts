import express from "express";
import swaggerUi from "swagger-ui-express";
import estudiantesRouter from "./routes/estudiantes.js";
import swaggerOutput from "./swagger_output.json" with { type: "json" };
const app = express();
const PORT = 3000;
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerOutput));

app.get("/", (req, res) => {
  res.json({
    status: "Servidor en línea",
    version: "1.0.0",
  });
});

app.use("/api/estudiantes", estudiantesRouter);

app.listen(PORT, () => {
  console.log(`[servidor]: Corriendo en http://localhost:${PORT}`);
});
