const key = "c5f861ce813a32445cf847fb4fb8e9c1";

async function getIp() {
  const response = await fetch("https://api.ipify.org/?format=json");

  if (!response.ok) {
    throw new Error("Failed to fetch IP");
  }

  const data = await response.json();
  return { ip: data.ip };
}

export default async function homePageLoader() {
  const { ip } = await getIp();

  const response = await fetch(
    `http://api.ipstack.com/${ip}?access_key=${key}`
  );
  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  const data = await response.json();

  return data;
}
