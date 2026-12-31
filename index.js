import dayjs from "dayjs";
import colors from "picocolors";

const releases = [
  { name: "1.0.0", day: "2026-11-02" },
  { name: "1.1.0", day: "2026-12-14" },
];

for (const { name, day } of releases) console.log(`${colors.green(name)}  ${dayjs(day).format("D MMMM YYYY")}`);
