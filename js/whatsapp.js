/* WhatsApp buttons and chat widget, shared by every public page.
   Nothing is sent to WhatsApp until the visitor clicks a button. */
{
  /* ===== Edit these ===== */
  const NUMBER = "918921233346"; // country code + number, digits only
  const DEFAULT_MESSAGE = "Hi CodeSphere Technologies, I'd like to enquire about your services.";
  const TOPICS = [
    ["Website", "Hi CodeSphere Technologies, I'd like to enquire about a website for my business."],
    ["Mobile app", "Hi CodeSphere Technologies, I'd like to enquire about building a mobile app."],
    ["Custom software", "Hi CodeSphere Technologies, I'd like to enquire about custom software for my business."],
    ["Get a quotation", "Hi CodeSphere Technologies, I'd like a quotation for a project. Here are the details: "]
  ];

  const ICON = '<svg class="wa-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>';
  const url = text => "https://wa.me/" + NUMBER + "?text=" + encodeURIComponent(text);

  /* A link that works out its message at the moment it is clicked. */
  function link(cls, label, message) {
    const a = document.createElement("a");
    a.className = cls;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = ICON + "<span></span>";
    a.lastChild.textContent = label;
    a.href = url(DEFAULT_MESSAGE);
    if (message) for (const ev of ["click", "auxclick"]) a.addEventListener(ev, () => { a.href = url(message()); });
    return a;
  }

  /* Enquiry form: send whatever has been filled in as a WhatsApp message. */
  const form = document.getElementById("enquiry"), send = document.getElementById("sendbtn");
  function formMessage() {
    const v = id => (document.getElementById(id)?.value || "").trim();
    const rows = [["Name", v("name")], ["Email", v("email")], ["Company", v("company")], ["Service", v("service")], ["Project details", v("details").slice(0, 1500)]].filter(r => r[1]);
    return rows.length ? DEFAULT_MESSAGE + "\n\n" + rows.map(([k, t]) => k + ": " + t).join("\n") : DEFAULT_MESSAGE;
  }
  if (form && send) {
    const row = document.createElement("div");
    row.className = "send-row";
    send.before(row);
    row.append(send, link("btn wa-btn", "Send on WhatsApp", formMessage));
  }

  /* Contact page header and the footer on every page. */
  document.querySelector(".reach")?.append(link("mailto wa-text", "Chat on WhatsApp"));
  document.querySelector("footer .foot-contact")?.after(link("btn wa-btn", "WhatsApp us"));

  /* Floating chat widget. */
  const box = document.createElement("div");
  box.className = "wa-widget";
  box.innerHTML = `
    <div class="wa-panel" id="wa-panel" role="dialog" aria-labelledby="wa-title" hidden>
      <div class="wa-head">${ICON}<div><strong id="wa-title">CodeSphere Technologies</strong><small>Chat with us on WhatsApp</small></div>
        <button type="button" class="wa-close" aria-label="Close chat"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
      <div class="wa-body"><p class="wa-bubble">Hello! What can we help you with? Pick a topic or write your own message.</p>
        <div class="wa-topics"></div></div>
      <form class="wa-form"><label for="wa-text">Your message</label><textarea id="wa-text" rows="3" maxlength="1500"></textarea>
        <button type="submit" class="btn wa-btn">${ICON}<span>Continue in WhatsApp</span></button></form>
    </div>
    <button type="button" class="wa-fab" aria-label="Chat on WhatsApp" aria-expanded="false" aria-controls="wa-panel">${ICON}</button>`;
  document.body.append(box);
  const q = s => box.querySelector(s), panel = q(".wa-panel"), fab = q(".wa-fab"), text = q("#wa-text");
  text.value = DEFAULT_MESSAGE;
  for (const [label, message] of TOPICS) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.onclick = () => { text.value = message; text.focus(); text.setSelectionRange(message.length, message.length); };
    q(".wa-topics").append(b);
  }
  const open = on => {
    panel.hidden = !on;
    fab.setAttribute("aria-expanded", String(on));
    (on ? q(".wa-close") : fab).focus({ preventScroll: true });
  };
  fab.onclick = () => open(panel.hidden);
  q(".wa-close").onclick = () => open(false);
  box.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) open(false); });
  q(".wa-form").onsubmit = e => {
    e.preventDefault();
    window.open(url(text.value.trim() || DEFAULT_MESSAGE), "_blank", "noopener,noreferrer");
  };
}
