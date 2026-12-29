// index.js
import fs from "fs";

const README = `# Hi, I'm Ferry 👋

Technical Lead from Balikpapan, turning field problems into production software.

## Core Skills
- **System Integration**
- **Solution Architecture**
- **Technical Leadership**

## Tech Stack
TypeScript · Node.js · Express · React · Next.js · MySQL · REST · GraphQL · Docker · GitHub Actions

## Featured Work
- [Face Recognition Attendance](https://github.com/ferryops/facial-recognition-attendance-system): Next.js, TypeScript, face-api.js, Supabase

## Writing
I write about software engineering on [dev.to/ferryops](https://dev.to/ferryops).

## Connect
[Portfolio](https://ferryops.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ferry-ananda-febian)
`;

fs.writeFileSync("README.md", README, "utf8");
console.log("README.md updated successfully.");
