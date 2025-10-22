import index from "./views/index.html";
const port = 3009;


Bun.serve({
  routes: {
    "/": index,
  },
  port
});

console.log(`Server is running on http://localhost:${port}`);

