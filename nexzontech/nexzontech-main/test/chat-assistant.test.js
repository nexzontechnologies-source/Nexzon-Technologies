const assert = require("node:assert/strict");
const test = require("node:test");
const { assistantReply } = require("../nexzontech/chat-assistant");

test("answers service prices, including individual packages and the full list", () => {
  assert.match(assistantReply("What is the price for data analytics?"), /Data Analytics starts at ₹10,000/);
  assert.match(assistantReply("How much for website maintenance?"), /Website Maintenance starts at ₹999 per month/);
  assert.match(assistantReply("Show me all prices"), /Restaurant Website ₹30,000/);
});

test("answers website security questions accurately without guaranteeing perfect security", () => {
  const answer = assistantReply("Is my customer data safe from hackers?");
  assert.match(answer, /row-level security/);
  assert.match(answer, /not read or change them/);
  assert.match(answer, /No website can promise it is impossible to hack/);
});

test("explains that assistant chat messages are not sent or stored", () => {
  assert.match(assistantReply("Are my chatbot messages stored?"), /aren’t sent to or stored by Nexzon/);
});

test("does not invent project delivery timelines", () => {
  assert.match(assistantReply("How long until my website is finished?"), /timing depends on the pages/);
});

test("does not invent answers outside its verified Nexzon information", () => {
  assert.match(assistantReply("What is the weather today?"), /I don’t have verified information beyond that/);
});
