import { applicationDefault, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const [action, email] = process.argv.slice(2);

if (!["grant", "revoke"].includes(action) || !email) {
  console.error(
    "Usage: npm run admin:grant -- user@example.com | npm run admin:revoke -- user@example.com",
  );
  process.exit(1);
}

if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  console.error(
    "Set GOOGLE_APPLICATION_CREDENTIALS to a Firebase service-account JSON file.",
  );
  process.exit(1);
}

initializeApp({
  credential: applicationDefault(),
  projectId: "motosalon-wortix",
});

try {
  const auth = getAuth();
  const user = await auth.getUserByEmail(email.trim());
  const claims = { ...user.customClaims };

  if (action === "grant") {
    claims.admin = true;
  } else {
    delete claims.admin;
  }

  await auth.setCustomUserClaims(
    user.uid,
    Object.keys(claims).length > 0 ? claims : null,
  );

  console.log(
    `Admin access ${action === "grant" ? "granted to" : "revoked from"} ${user.email}.`,
  );
  console.log("The user must sign out and sign in again for the change to apply.");
} catch (error) {
  console.error(`Failed to ${action} admin access: ${error.message}`);
  process.exitCode = 1;
}
