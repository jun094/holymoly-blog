import { createFromSource } from "fumadocs-core/search/server";
import { blogSource } from "@/lib/source";

export const { GET } = createFromSource(blogSource);
