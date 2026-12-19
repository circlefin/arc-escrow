/**
 * Copyright 2026 Circle Internet Group, Inc.  All rights reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import assert from "node:assert/strict";
import { test } from "node:test";

import { resolveBaseUrl } from "./base-url.ts";

test("adds https:// to a scheme-less Vercel hostname", () => {
  assert.equal(
    resolveBaseUrl("arc-escrow-abc123.vercel.app"),
    "https://arc-escrow-abc123.vercel.app"
  );
});

test("keeps a manually configured URL with a scheme unchanged", () => {
  assert.equal(
    resolveBaseUrl("https://your-app.vercel.app"),
    "https://your-app.vercel.app"
  );
  assert.equal(resolveBaseUrl("http://localhost:3000"), "http://localhost:3000");
});

test("adds http:// to a scheme-less local host", () => {
  assert.equal(resolveBaseUrl("localhost:3000"), "http://localhost:3000");
  assert.equal(resolveBaseUrl("127.0.0.1:3000"), "http://127.0.0.1:3000");
});

test("strips trailing slashes so callers can append /path", () => {
  assert.equal(
    resolveBaseUrl("https://your-app.vercel.app/"),
    "https://your-app.vercel.app"
  );
});

test("falls back to localhost when unset or blank", () => {
  assert.equal(resolveBaseUrl(undefined), "http://localhost:3000");
  assert.equal(resolveBaseUrl(""), "http://localhost:3000");
  assert.equal(resolveBaseUrl("   "), "http://localhost:3000");
});

test("result is usable as an absolute URL base", () => {
  const baseUrl = resolveBaseUrl("arc-escrow-abc123.vercel.app");
  assert.equal(
    new URL(`${baseUrl}/api/wallet/balance`).href,
    "https://arc-escrow-abc123.vercel.app/api/wallet/balance"
  );
});
