import { Router } from "express";
import { getSnippets } from "../controllers/snippet.controller";

const router = Router();

router.get("/", getSnippets);

export default router;
