import { Router, type IRouter } from "express";
import { CreateQuoteRequestBody, CreateQuoteRequestResponse } from "@workspace/api-zod";
import { db, quoteRequestsTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/quote-requests", async (req, res) => {
  const parsed = CreateQuoteRequestBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const { name, phone, email, service, message } = parsed.data;

  try {
    const [row] = await db
      .insert(quoteRequestsTable)
      .values({
        name,
        phone,
        email,
        service: service ?? null,
        message: message ?? null,
      })
      .returning();

    if (!row) {
      res.status(500).json({ error: "Failed to save quote request" });
      return;
    }

    const data = CreateQuoteRequestResponse.parse({
      id: row.id,
      name: row.name,
      phone: row.phone,
      email: row.email,
      service: row.service,
      message: row.message,
      createdAt: row.createdAt.toISOString(),
    });

    res.status(201).json(data);
  } catch (err) {
    req.log.error({ err }, "Failed to create quote request");
    res.status(500).json({ error: "Failed to save quote request" });
  }
});

export default router;
