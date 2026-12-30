module.exports = async function (context, req) {
  context.res = {
    headers: { "Content-Type": "application/json" },
    body: {
      message: "Hello from Khaled's Azure Function",
      time: new Date().toISOString()
    }
  };
};
