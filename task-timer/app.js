const tasks = [
  { name: "Check GitHub SSH push", minutes: 5, done: true },
  { name: "Review PHP login flow", minutes: 20, done: false }
];

function summarize(list) {
  const remaining = list
    .filter((item) => !item.done)
    .reduce((total, item) => total + item.minutes, 0);

  console.log(`Total tasks: ${list.length} | Remaining minutes: ${remaining}`);
  for (const item of list) {
    const mark = item.done ? "[x]" : "[ ]";
    console.log(`${mark} ${item.name} (${item.minutes}m)`);
  }
}

summarize(tasks);