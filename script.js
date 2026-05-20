window.history.scrollRestoration = "manual";

window.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("links");

  const links = [
    { name: "Facebook", url: "https://www.facebook.com/share/1CURDVkGC7/?mibextid=wwXIfr", icon: "fa-facebook-f" },
    { name: "TikTok", url: "https://www.tiktok.com/@mitchberryswyt?_r=1&_t=ZS-96W4kDuH8wH", icon: "fa-tiktok" },
    { name: "WhatsApp", url: "https://wa.me/+639064627280", icon: "fa-whatsapp" }
  ];

  links.forEach(link => {
    const a = document.createElement("a");
    a.href = link.url;
    a.target = "_blank";
    a.className = "link-btn";

    const icon = document.createElement("div");
    icon.className = "social-icon";

    const i = document.createElement("i");
    i.className = `fa-brands ${link.icon}`;

    icon.appendChild(i);

    const text = document.createElement("span");
    text.textContent = link.name;

    const arrow = document.createElement("div");
    arrow.textContent = "";

    a.appendChild(icon);
    a.appendChild(text);
    a.appendChild(arrow);

    container.appendChild(a);
  });
});