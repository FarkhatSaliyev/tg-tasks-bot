// src/google.js
const path = require("path");
const fs = require("fs");
const { google } = require("googleapis");

// Service account path
const serviceAccountPath = path.join(
  __dirname,
  "../creds/service-account.json"
);

async function fetchTasks(documentId) {
  // Check if service account file exists when actually trying to use it
  if (!fs.existsSync(serviceAccountPath)) {
    throw new Error(
      `Service account file not found at: ${serviceAccountPath}\n` +
        `Please place your Google Cloud service account JSON file in the creds/ directory.`
    );
  }

  try {
    // Use key file from ./creds/service-account.json
    const auth = new google.auth.GoogleAuth({
      keyFile: serviceAccountPath,
      scopes: ["https://www.googleapis.com/auth/documents.readonly"],
    });

    const authClient = await auth.getClient();
    const docs = google.docs({ version: "v1", auth: authClient });

    const res = await docs.documents.get({ documentId });
    const content = res.data.body?.content || [];

    const tasks = [];
    for (const elem of content) {
      const p = elem.paragraph;
      if (!p || !p.bullet) continue; // only bullets
      const text = (p.elements || [])
        .map((e) => e.textRun?.content || "")
        .join("")
        .trim()
        .replace(/\n+$/, ""); // strip trailing newlines
      if (text) tasks.push(text);
    }
    return tasks;
  } catch (error) {
    if (error.code === 404) {
      throw new Error(
        `Google Doc not found. Please check your GOOGLE_DOC_ID: ${documentId}`
      );
    } else if (error.code === 403) {
      throw new Error(
        `Access denied. Please ensure your service account has access to the Google Doc.`
      );
    } else {
      throw new Error(`Google API error: ${error.message}`);
    }
  }
}

module.exports = { fetchTasks };
