(function () {
  function reply(message) {
    var q = String(message || "").toLowerCase();

    if (!q.trim()) return "Hello! I'm RAZACK. What would you like help with?";

    if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q)) {
      return "Hello! I'm RAZACK, your personal assistant. How can I help you today?";
    }

    if (q.includes("your name") || q.includes("who are you")) {
      return "My name is RAZACK, your personal assistant, created by Abdul Razack Jalloh.";
    }

    if (q.includes("what can you do") || q.includes("help me")) {
      return "I can help with basic business questions, profit calculations, English learning, Chinese phrases, and online safety.";
    }

    if (q.includes("profit") || q.includes("selling price")) {
      return "To calculate profit, subtract your total costs from your selling price. For example, $15 selling price minus $8 costs gives $7 profit.";
    }

    if (q.includes("dropshipping")) {
      return "Dropshipping lets you sell products without keeping stock. A supplier sends the product to your customer.";
    }

    if (q.includes("supplier")) {
      return "Check a supplier's product quality, shipping costs, delivery times, tracking, returns and reviews before buying.";
    }

    if (q.includes("shopify")) {
      return "Shopify is a platform for building and managing an online store.";
    }

    if (q.includes("scam") || q.includes("suspicious") || q.includes("fraud")) {
      return "Be careful with unexpected prizes, urgent payment requests and messages asking for passwords, PINs or verification codes.";
    }

    if (q.includes("learn english") || q.includes("english lesson")) {
      return "English lesson: 'I am learning English.' This means you are studying the English language.";
    }

    if (q.includes("你好")) return "你好 (nǐ hǎo) means Hello in Chinese.";

    if (q.includes("谢谢")) return "谢谢 (xièxie) means Thank you in Chinese.";

    if (q.includes("how are you")) {
      return "I'm ready to help! Thank you for asking. How are you doing?";
    }

    return "I'm RAZACK. I don't have an answer for that question in my built-in knowledge yet. Try asking about business, English, Chinese or online safety.";
  }

  window.RAZACK_BRAIN = {
    reply: reply
  };
})();
