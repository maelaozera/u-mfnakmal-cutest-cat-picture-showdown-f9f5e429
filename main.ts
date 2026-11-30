// Cutest Cat Picture Showdown — entry program.
//
// Writes the AI-generated cat picture shipped with this repository
// (cat.jpg, 1024 x 1024 JPEG) to /output/entry.png, exactly as the
// competition gate expects: one whole PNG or JPEG, at most 1 MiB,
// 1024 by 1024 pixels.
//
// The picture itself is generated up front (see README.md) and shipped
// as an asset, so this program is fully deterministic and needs no
// network: it only copies bytes that are already in the repository.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.png");
const MAX_BYTES = 1_048_576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

// The picture lives next to this entrypoint in the repository.
const entryDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(entryDir, "cat.jpg");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Read the two-byte JPEG start-of-image marker and the frame header
// (SOF0/SOF2) so we can confirm the picture really is a 1024 x 1024
// JPEG before we hand it to the gate.
function jpegDimensions(bytes: Buffer): { width: number; height: number } {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    fail("cat.jpg does not start with a JPEG SOI marker");
  }

  let offset = 2;
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) {
      fail(`bad JPEG marker at offset ${offset}`);
    }
    const marker = bytes[offset + 1];
    const length = bytes.readUInt16BE(offset + 2);
    if (length < 2 || offset + 2 + length > bytes.length) {
      fail("truncated JPEG segment");
    }
    // SOF0 (baseline) or SOF2 (progressive) carry width and height.
    if (marker === 0xc0 || marker === 0xc2) {
      const height = bytes.readUInt16BE(offset + 5);
      const width = bytes.readUInt16BE(offset + 7);
      return { width, height };
    }
    // Standalone markers (RSTn, TEM) have no length field.
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
      offset += 2;
    } else {
      offset += 2 + length;
    }
  }
  fail("no JPEG frame header (SOF) found in cat.jpg");
}

function main(): void {
  if (!existsSync(sourcePath)) {
    fail(`bundled picture not found: ${sourcePath}`);
  }

  const bytes = readFileSync(sourcePath);
  if (bytes.length === 0 || bytes.length > MAX_BYTES) {
    fail(`cat.jpg is ${bytes.length} bytes; gate allows at most ${MAX_BYTES}`);
  }

  const { width, height } = jpegDimensions(bytes);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail(`cat.jpg is ${width}x${height}; gate requires 1024x1024`);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(sourcePath, OUTPUT_PATH);

  const written = statSync(OUTPUT_PATH);
  if (written.size !== bytes.length) {
    fail(`wrote ${written.size} bytes, expected ${bytes.length}`);
  }

  // Confirm the copy is byte-for-byte the picture we validated above,
  // so a partial write can never slip past the gate.
  const copied = readFileSync(OUTPUT_PATH);
  if (!copied.equals(bytes)) {
    fail("output differs from the validated picture");
  }

  console.log(`wrote ${OUTPUT_PATH} (${width}x${height} JPEG, ${written.size} bytes)`);
}

main();
