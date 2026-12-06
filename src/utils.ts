import { createHash } from "node:crypto";

export function md5(data: string) {
    return createHash("md5").update(data, "utf8").digest("hex");
}

export function jsonHeaders(others: RequestInit['headers'] = {}): RequestInit['headers'] {
    return {
        "Content-Type": "application/json",
        ...others,
    };
}