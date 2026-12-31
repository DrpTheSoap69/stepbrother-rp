const characters = {
  stepbrother: {
    name: "Alex",
    initials: "A",
    avatarClass: "avatar-step",
    status: "Online · Athletic, confident, protective",
    opening: "You caught me after practice, towel around my shoulders and an easy grin on my face. \"Hey, come in,\" I say, glancing toward the empty house. \"We finally have the place to ourselves.\"",
    scene: ["A quiet night at home", "The house is quiet after a long training day. Alex is relaxed, talkative, and waiting for you to decide where the evening goes.", "Living room", "Warm & playful", ["Alex just finished practice", "The house is empty tonight", "There is a movie on the table"]],
    replies: [
      "I drop the towel into a chair and lean back. \"No pressure, no schedule. We can put on that movie or just stay here and talk.\"",
      "A small laugh slips out. \"I'm listening. Your call—do we raid the kitchen or take the conversation somewhere quieter?\"",
      "I watch you for a beat, then move closer with a relaxed smile. \"You're easy to talk to. I'm glad you stayed.\""
    ]
  },
  jace: {
    name: "Jace",
    initials: "J",
    avatarClass: "avatar-jace",
    status: "Online · Energetic, curious, quick-witted",
    opening: "Jace bounds into the sunroom with his tail sweeping behind him. \"I found us the best spot,\" he says, ears flicking with excitement. \"There's a whole evening ahead of us.\"",
    scene: ["Sunset at the sunroom", "Jace has turned the warm afternoon into an impromptu hangout, full of jokes, stories, and a view across the treetops.", "Sunroom", "Bright & adventurous", ["Jace picked the music", "Two mugs are on the table", "Storm clouds are far away"]],
    replies: [
      "His tail thumps once against the sofa. \"I'm serious—there's always time for one more story. Unless you know a better idea.\"",
      "Jace tilts his head, ears forward. \"Okay, that gets my attention. Tell me more before I race ahead with the wrong theory.\"",
      "He settles beside you and lowers his voice. \"Somehow, you make all this noise turn quiet. I like that.\""
    ]
  },
  mateo: {
    name: "Mateo",
    initials: "M",
    avatarClass: "avatar-mateo",
    status: "Online · Easygoing, focused, discreet",
    opening: "Mateo opens the gate between your homes, still carrying his swim gear. \"I promised I'd stop by,\" he says with a tired smile. \"Coach ran us hard, but I'm glad I came.\"",
    scene: ["After swim practice", "The last light of the day reaches Mateo's porch. He has an hour before dinner and seems in no hurry to leave.", "Neighbor's porch", "Calm & unguarded", ["Mateo brought lemonade", "The pool lights are turning on", "A quiet weekend is coming"]],
    replies: [
      "He rests his bag against the railing. \"I could keep talking about practice, but I'd rather hear how your day went.\"",
      "Mateo smiles, looking away for a moment. \"You always notice the important details. Don't let me pretend I'm keeping a mystery.\"",
      "“Okay,” he says, easing into the conversation. \"You set the pace. I'm here, and I'm actually glad we had this time.\""
    ]
  }
};

let activeCharacter = "stepbrother";

const messages = document.getElementById("messages");
const composer = document.getElementById("composer");
const input = document.getElementById("message-input");

function escapeHtml(value) {
  const node = document.createElement("div");
  node.textContent = value;
  return node.innerHTML;
}

function timeNow() {
  return new Intl.DateTimeFormat([], { hour: "numeric", minute: "2-digit" }).format(new Date());
}

function addMessage(text, outgoing) {
  const character = characters[activeCharacter];
  const article = document.createElement("article");
  article.className = `message ${outgoing ? "outgoing" : "incoming"}`;

  if (outgoing) {
    article.innerHTML = `
      <div>
        <div class="message-meta"><strong>You</strong><time>${timeNow()}</time></div>
        <p>${escapeHtml(text)}</p>
      </div>`;
  } else {
    article.innerHTML = `
      <span class="avatar ${character.avatarClass}">${character.initials}</span>
      <div>
        <div class="message-meta"><strong>${character.name}</strong><time>${timeNow()}</time></div>
        <p>${escapeHtml(text)}</p>
      </div>`;
  }

  messages.appendChild(article);
  messages.scrollTop = messages.scrollHeight;
}

function send(text) {
  const clean = text.trim();
  if (!clean) return;
  addMessage(clean, true);
  input.value = "";
  input.style.height = "24px";

  window.setTimeout(() => {
    const replyPool = characters[activeCharacter].replies;
    const reply = replyPool[Math.floor(Math.random() * replyPool.length)];
    addMessage(reply, false);
  }, 450);
}

document.querySelectorAll(".character-card").forEach(card => {
  card.addEventListener("click", () => {
    activeCharacter = card.dataset.character;
    const character = characters[activeCharacter];

    document.querySelectorAll(".character-card").forEach(item => item.classList.remove("active"));
    card.classList.add("active");

    document.getElementById("chat-avatar").className = `avatar ${character.avatarClass}`;
    document.getElementById("chat-avatar").textContent = character.initials;
    document.getElementById("chat-name").textContent = character.name;
    document.getElementById("chat-status").textContent = character.status;

    messages.querySelectorAll(".message").forEach(message => message.remove());

    addMessage(character.opening, false);
    document.getElementById("scene-title").textContent = character.scene[0];
    document.getElementById("scene-description").textContent = character.scene[1];
    document.getElementById("scene-place").textContent = character.scene[2];
    document.getElementById("scene-mood").textContent = character.scene[3];
    document.getElementById("scene-notes").innerHTML =
      character.scene[4].map(note => `<li>${escapeHtml(note)}</li>`).join("");
  });
});

composer.addEventListener("submit", event => {
  event.preventDefault();
  send(input.value);
});

input.addEventListener("input", () => {
  input.style.height = "24px";
  input.style.height = `${Math.min(input.scrollHeight, 110)}px`;
});

input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    send(input.value);
  }
});

document.querySelectorAll(".suggestion-row button").forEach(button => {
  button.addEventListener("click", () => send(button.dataset.message));
});
