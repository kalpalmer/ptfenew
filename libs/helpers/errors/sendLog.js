async function sendLog(message) {
  await fetch("/api/logs", {
    method: "POST",
    body: JSON.stringify(message),
  });
}

export async function sendFetchLog(fetchResponse) {
  if (fetchResponse) {
    const { status, statusText, data } = fetchResponse;

    await sendLog({
      error: {
        message: `Fetching error ${status} ${statusText}`,
        data: { ...data, trace: data.trace?.slice(0, 3) },
      },
    });
  } else {
  }
}

export async function sendReactLog(reactLog) {
  const { error, errorInfo, path } = reactLog;

  await sendLog({
    error: {
      message: error.message,
      stack: error.stack,
    },
    errorInfo: { ...errorInfo },
    path,
  });
}
