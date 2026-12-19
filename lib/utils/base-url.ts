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

const LOCAL_BASE_URL = "http://localhost:3000";

/**
 * Normalizes a deployment base URL from the environment.
 *
 * Vercel's system variables (`VERCEL_URL`, `NEXT_PUBLIC_VERCEL_URL`) contain
 * only the deployment hostname, without a protocol scheme, while a manually
 * configured value (see `.env.example`) includes one. Callers build absolute
 * URLs with `${baseUrl}/api/...` and `new URL(baseUrl)`, both of which throw
 * on a scheme-less hostname, so add the missing scheme here. Local hosts get
 * `http://`, everything else `https://`. Trailing slashes are stripped so
 * callers can always append `/path`.
 */
export function resolveBaseUrl(rawUrl: string | undefined): string {
  const value = rawUrl?.trim().replace(/\/+$/, "");

  if (!value) {
    return LOCAL_BASE_URL;
  }

  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  const isLocalHost = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(value);
  return `${isLocalHost ? "http" : "https"}://${value}`;
}
