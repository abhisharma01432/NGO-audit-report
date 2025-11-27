import axios from "axios";

export async function retryAxiosPost(url, body, opts = {}, retries = 2, delay = 800) {
  let attempt = 0;
  while (true) {
    try {
      return await axios.post(url, body, opts);
    } catch (err) {
      if (attempt >= retries) throw err;
      attempt++;
      await new Promise((r) => setTimeout(r, delay));
      delay *= 2;
    }
  }
}
