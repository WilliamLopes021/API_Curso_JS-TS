export default function (obj, model) {
  const set = new Set(Object.keys(model));
  let contains = true;

  for (let i in obj) {
    if (set.has(i)) {
      continue;
    } else {
      contains = false;
    }
  }

  return contains;
}
