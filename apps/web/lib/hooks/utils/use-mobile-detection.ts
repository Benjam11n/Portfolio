"use client";

import { createMediaQueryHook } from "./create-media-query-hook";

export const useMobileDetection = createMediaQueryHook("(max-width: 767px)");
