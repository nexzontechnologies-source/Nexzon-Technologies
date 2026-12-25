(function attachChatAssistant(root, factory) {
  const assistant = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = assistant;
  } else {
    root.NexzonChatAssistant = assistant;
  }
}(globalThis, () => {
  const services = [
    ["Basic Business Website", "₹15,000"],
    ["Restaurant Website", "₹30,000"],
    ["E-commerce Website", "₹85,000"],
    ["Custom Website", "₹90,000+"],
    ["Website Maintenance", "₹999 per month"],
    ["Website Redesign", "₹10,000"],
    ["Data Analytics", "₹10,000"],
  ];

  function normalize(text) {
    return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  }

  function assistantReply(question) {
    const text = normalize(question);
    if (!text) return "Ask me about Nexzon’s services, starting prices, process, or inquiry privacy.";

    if (/\b(hello|hi|hey|namaste|good morning|good afternoon)\b/.test(text)) {
      return "Hi! I can help with Nexzon’s services, starting prices, project process, and inquiry privacy. What would you like to know?";
    }

    if (/\b(secur|hack|privacy|private|protect|safe|encrypt|database|customer information|customer info)\b/.test(text)
      || /\b(data|inquiry|inquiries|enquiry|enquiries)\b.*\b(store|stored|save|saved|see|view|read|access|secure|private|protect|encrypt)\b/.test(text)) {
      return "The website sends inquiries to Supabase over HTTPS. The database schema enables row-level security and grants public visitors permission to submit inquiries, not read or change them. Supabase project members can view submissions in the dashboard. Chat messages stay in your browser and aren’t sent to or stored by Nexzon. Don’t include passwords or other highly sensitive information in an enquiry. No website can promise it is impossible to hack, and I can’t verify the live project’s security settings.";
    }

    if (/\b(chat|chatbot|conversation|messages|store this|save this)\b/.test(text)) {
      return "This assistant runs in your browser. Chat messages aren’t sent to or stored by Nexzon. To contact the team, submit the project enquiry form or email nexzontechnologies@gmail.com.";
    }

    if (/\b(price|prices|pricing|cost|costs|budget|rate|rates|how much|starting price)\b/.test(text)) {
      const requestedService = services.find(([name]) => text.includes(normalize(name)));
      if (requestedService) {
        return `${requestedService[0]} starts at ${requestedService[1]}. Final pricing depends on your project scope; contact us for a quote.`;
      }
      return `Starting prices: ${services.map(([name, price]) => `${name} ${price}`).join("; ")}. These are starting prices in INR; the final quote depends on your project scope.`;
    }

    const requestedService = services.find(([name]) => text.includes(normalize(name)));
    if (requestedService) {
      return `${requestedService[0]} starts at ${requestedService[1]}. Tell us a little about your goals in the project enquiry form, and Nexzon can discuss the right scope with you.`;
    }

    if (/\b(service|services|what do you offer|what can you do|offerings)\b/.test(text)) {
      return `Nexzon offers ${services.map(([name]) => name).join(", ")}. Tell me what you’re trying to build, and I can suggest a starting point.`;
    }

    if (/\b(process|start|begin|get started|first step|how does it work|how it works)\b/.test(text)) {
      return "Start by sharing your business, audience, goals, and any examples you like in the project enquiry form. Nexzon will discuss the right service, pages, and project scope before confirming a quote.";
    }

    if (/\b(timeline|how long|duration|deadline|delivery|finish|finished|launch date)\b/.test(text)) {
      return "Project timing depends on the pages, content, and features involved. Nexzon will confirm a timeline after discussing your requirements and project scope.";
    }

    if (/\b(mobile|phone|responsive|screen|tablet)\b/.test(text)) {
      return "The website services are designed to work across screen sizes. Share your project requirements in the enquiry form so Nexzon can confirm what your specific project needs.";
    }

    if (/\b(email|contact|talk|human|person|owner|quote|enquiry|inquiry)\b/.test(text)) {
      return "You can send a project enquiry using the form on this page or email nexzontechnologies@gmail.com. Include what you’re building, your goals, and a way to reach you.";
    }

    if (/\b(thank|thanks|thank you)\b/.test(text)) {
      return "You’re welcome! Ask me about any Nexzon service, its starting price, or how to get in touch.";
    }

    return "I can answer questions about Nexzon’s services, starting prices, project process, and inquiry privacy. I don’t have verified information beyond that. For anything else, email nexzontechnologies@gmail.com or send a project enquiry.";
  }

  return { assistantReply };
}));
