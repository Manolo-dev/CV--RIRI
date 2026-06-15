const target = [];

function filter(item) {
  return item.for.length === 0 || (target.length > 0 && item.for.some(t => target.includes(t)));
}

function compileContent(content) {
  return content
    .replace(/--/g, "–")
    .split('\n')
    .map(p => `<p>${p.trim()}</p>`)
    .join('');
}

const cvspace = {
  setContacts: function(container) {
    const labels = { phone: "Téléphone", mail: "E-mail", address: "Adresse" };
    const contacts = { ...cvData.contacts, address: `${cvData.contacts.address}, ${cvData.contacts.add}` };
    delete contacts.add;
    let html = "<h3>Contacts</h3>";
    for (const [key, value] of Object.entries(contacts)) {
      html += `<h4>${labels[key] ?? key}</h4>${value}`;
    }
    html += "<hr>";
    container.innerHTML += html;
  },

  setPersonality: function(container) {
    const sections = {};

    for(const item of cvData.personality) {
      if(!filter(item)) continue;
      if(!sections[item.section]) sections[item.section] = [];
      sections[item.section].push([item.name, item.add]);
    }

    let html = "";
    for(const [section, items] of Object.entries(sections)) {
      html += `<div section="${section.toLowerCase().replace(/\s/g, "-")}">`;
      html += `<h3>${section}</h3><ul>`;
      for(const [name, add] of items) html += add != "" ? `<li>${name}<br><i>${add}</i></li>` : `<li>${name}</li>`;
      html += `</ul></div><hr>`;
    }

    container.innerHTML += html;
  },

  setExperience: function(container) {
    const sections = {};

    for(const item of cvData.experience) {
      if(!filter(item)) continue;
      if(!sections[item.section]) sections[item.section] = [];
      sections[item.section].push(item);
    }

    let html = "";
    for(const [section, items] of Object.entries(sections)) {
      html += `<div section="${section.toLowerCase().replace(/\s/g, "-")}">`;
      html += `<h2>${section}</h2><table>`;

      for(const item of items) {
        let cell = `<b>${item.title}</b>`;
        if(item.establishment)  cell += `<br>${item.establishment}`;
        if(item.description)    cell += `<br>${item.description}`;
        if(item.options.length) cell += item.options.map((o, i) => `<br>&emsp;&emsp;<b>Option ${i + 1} :</b>&emsp;<i>${o}</i>`).join("");
        html += `<tr><td>${item.duration}</td><td>${cell}</td></tr>`;
      }

      html += `</table></div><hr>`;
    }

    container.innerHTML += html;
  },

  setName: function(container) {
    container.innerHTML += `<center><h1>${cvData.name}</h1></center>`
  },

  setImg: function(container) {
    container.innerHTML += `<img style="width: 100%;" src="${cvData.image}"><div c></div>`;
  }
}

const lmspace = {
  setContacts: function(container) {
    let html = '<div l class="address">';

    html += `${cvData.name}<br>`;
    html += `${cvData.contacts.address}<br>`;
    html += `${cvData.contacts.add}<br>`;
    html += `${cvData.contacts.phone}<br>`;
    html += `${cvData.contacts.mail}<br>`;

    html += "</div>";
    container.innerHTML += html;
  },

  setLetter: function(container) {
    let html = "";

    for(const item of cvData.motivations) {
      if(!filter(item)) continue;
      html += '<div r class="recipient">'
      html += `${item.recipient}<br>`;
      html += `<br>${item.date}`;
      html += "</div><br><br>";
      html += `<h4>Objet: ${item.object}</h4>`;
      html += `<p>${compileContent(item.content)}</p>`;
      html += `<div r>${cvData.name}</div>`;
    }

    container.innerHTML += html;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  cv = document.querySelector("body.cv");
  if(cv) {
    cvspace.setImg(cv.querySelector(".left"));
    cvspace.setContacts(cv.querySelector(".left div[c]"));
    cvspace.setPersonality(cv.querySelector(".left div[c]"));
    cvspace.setName(cv.querySelector(".right"));
    cvspace.setExperience(cv.querySelector(".right"));
  }
  lm = document.querySelector("body.lm");
  if(lm) {
    lmspace.setContacts(lm.querySelector(".letter"));
    lmspace.setLetter(lm.querySelector(".letter"));
  }
});