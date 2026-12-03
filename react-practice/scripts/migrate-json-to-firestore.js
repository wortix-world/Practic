import { readFileSync } from "node:fs";
import { applicationDefault, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import JSON5 from "json5";

if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  console.error(
    "Set GOOGLE_APPLICATION_CREDENTIALS to a Firebase service-account JSON file.",
  );
  process.exit(1);
}

const source = JSON5.parse(
  readFileSync(new URL("../db.json5", import.meta.url), "utf8"),
);
const collections = ["products", "categories", "orders"];

for (const name of collections) {
  if (!Array.isArray(source[name])) {
    throw new Error(`The local database has no valid "${name}" array.`);
  }
}

initializeApp({
  credential: applicationDefault(),
  projectId: "motosalon-wortix",
});

const db = getFirestore();
const existingCollections = await Promise.all(
  collections.map((name) => db.collection(name).limit(1).get()),
);

const populated = existingCollections
  .map((snapshot, index) => (snapshot.empty ? null : collections[index]))
  .filter(Boolean);

if (populated.length > 0) {
  throw new Error(
    `Migration stopped to avoid overwriting existing data in: ${populated.join(", ")}.`,
  );
}

const records = collections.flatMap((name) =>
  source[name].map((record) => ({ collection: name, record })),
);

if (records.length > 500) {
  throw new Error("Migration exceeds Firestore's 500-write batch limit.");
}

const batch = db.batch();

for (const { collection, record } of records) {
  if (record.id === undefined || record.id === null || String(record.id) === "") {
    throw new Error(`A record in "${collection}" has no id.`);
  }
  batch.set(db.collection(collection).doc(String(record.id)), record);
}

await batch.commit();

for (const name of collections) {
  console.log(`Imported ${source[name].length} ${name}.`);
}
