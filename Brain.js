
(function () {
  function reply(message) {
    var q = String(message || "").toLowerCase();

    if (!q.trim()) {
      return "Hello! I'm RAZACK. What would you like help with?";
    }

    if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q)) {
      return "Hello! I'm RAZACK, your personal assistant. How can I help you today?";
    }

    if (q.includes("your name") || q.includes("who are you")) {
      return "My name is RAZACK, your personal assistant, created by Abdul Razack Jalloh.";
    }

    if (q.includes("what can you do") || q.includes("help me")) {
      return "I can help with basic business questions, profit calculations, English learning, simple Chinese phrases, and online safety. I work from built-in knowledge and cannot check live information.";
    }

    if (q.includes("profit") || q.includes("selling price")) {
      return "To calculate profit, add your product cost, shipping and other costs. Then subtract those costs and payment fees from your selling price. Example: selling price $15 minus total costs $8 gives $7 profit before any extra fees.";
    }

    if (q.includes("dropshipping")) {
      return "Dropshipping is a way to sell products without keeping stock yourself. A supplier sends the product to your customer. Before choosing a supplier, check product quality, delivery times, costs and return policies.";
    }

    if (q.includes("supplier")) {
      return "Before choosing a supplier, ask about product quality, shipping costs, delivery times, tracking numbers, returns and refunds. Check reviews carefully and avoid paying unknown sellers without verification.";
    }

    if (q.includes("shopify")) {
      return "Shopify is a platform for building an online store. You can add products, organize your pages and manage orders. Check subscription costs and payment availability in your country before starting.";
    }

    if (q.includes("scam") || q.includes("suspicious") || q.includes("fraud")) {
      return "Be careful with unexpected prizes, urgent payment requests and messages asking for passwords, PINs or verification codes. Never share your private codes. Verify the sender independently.";
    }

    if (q.includes("learn english") || q.includes("english lesson")) {
      return "English lesson: 'I am learning English.' This means you are studying the English language. Example: 'I am learning English every day.'";
    }

    if (q.includes("你好")) {
      return "你好 (nǐ hǎo) means 'Hello' in Chinese.";
    }

    if (q.includes("谢谢")) {
      return "谢谢 (xièxie) means 'Thank you' in Chinese.";
    }

    if (q.includes("how are you")) {
      return "I'm ready to help! Thank you for asking. How are you doing?";
    }

    return "I'm RAZACK. I don't have an answer for that question in my built-in knowledge yet. Try asking about business, dropshipping, English, Chinese phrases or online safety.";
  }

  window.RAZACK_BRAIN = {
    reply: reply
  };
})();
