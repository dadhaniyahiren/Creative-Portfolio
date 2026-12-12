import { handleContactRequest } from "../server/mailer.js";

export default async function handler(req, res) {
  await handleContactRequest(req, res);
}
