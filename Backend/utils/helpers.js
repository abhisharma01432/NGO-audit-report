export const toBase64 = (file) =>
  file ? `data:${file.mimetype};base64,${file.buffer.toString("base64")}` : "";

export const sanitizeHtml = (s) => {
  if (!s) return "";
  return String(s)
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "");
};

export const escapeForTemplate = (s) =>
  String(s || "")
    .replace(/`/g, "&#96;")
    .replace(/\$\{/g, "&#36;{");
