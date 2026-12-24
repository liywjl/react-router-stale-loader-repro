export const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

let savedName = 'old name';

export const getSavedName = () => savedName;

export async function fetchName() {
  const name = savedName;
  await wait(100);

  return name;
}

export async function updateName(name) {
  await wait(300);
  savedName = name;
}
