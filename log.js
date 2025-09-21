// log.js - Script log response

if ($response) {
  try {
    let body = $response.body || "";
    console.log("📌 Zalo Token Response:", body);
    $done({ body });
  } catch (e) {
    console.log("❌ Parse error:", e);
    $done({});
  }
}
