(function () {
  var WA = '923074206254';
  var EMAIL = 'knseocomany@gmail.com';
  var KEY = 'YOUR_WEB3FORMS_KEY';
  function byId(id) { return document.getElementById(id); }

  function updateSerp() {
    var title = byId('st').value;
    var description = byId('sd').value;
    byId('pt').textContent = title || 'Your page title';
    byId('pd').textContent = description || 'Your meta description will appear here.';
    byId('cnt').textContent = 'Title: ' + title.length + ' characters (aim for about 50-60). Description: ' + description.length + ' characters (aim for about 140-160).';
  }
  if (byId('st') && byId('sd')) {
    byId('st').addEventListener('input', updateSerp);
    byId('sd').addEventListener('input', updateSerp);
    updateSerp();
  }

  function updateKeywordStats() {
    var text = byId('kt').value.trim();
    var keyword = byId('kw').value.trim().toLowerCase();
    var words = text ? text.split(/\s+/).length : 0;
    var count = 0;
    if (keyword && text) {
      var lowerText = text.toLowerCase();
      var offset = 0;
      while ((offset = lowerText.indexOf(keyword, offset)) > -1) {
        count++;
        offset += keyword.length;
      }
    }
    var density = words && keyword ? (count * keyword.split(/\s+/).length / words * 100).toFixed(1) : '0.0';
    byId('kr').textContent = 'Words: ' + words + ' | Characters: ' + text.length + (keyword ? ' | "' + keyword + '" appears ' + count + ' times (' + density + '% density)' : '');
  }
  if (byId('kt') && byId('kw')) {
    byId('kt').addEventListener('input', updateKeywordStats);
    byId('kw').addEventListener('input', updateKeywordStats);
    updateKeywordStats();
  }

  function enquiryMessage(form) {
    return 'Hi KN SEO, I’m ' + form.elements.n.value + ' (' + form.elements.e.value + '). Website: ' + (form.elements.w.value || 'n/a') + '. Service: ' + form.elements.s.value + '. ' + form.elements.m.value;
  }
  var form = byId('cf');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var message = byId('msg');
      if (KEY === 'YOUR_WEB3FORMS_KEY') {
        message.textContent = 'Email sending is not set up yet. Opening your email app instead…';
        window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Enquiry: ' + form.elements.s.value) + '&body=' + encodeURIComponent(enquiryMessage(form));
        return;
      }
      message.textContent = 'Sending…';
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify({access_key: KEY, subject: 'New KN SEO enquiry: ' + form.elements.s.value, name: form.elements.n.value, email: form.elements.e.value, website: form.elements.w.value, service: form.elements.s.value, message: form.elements.m.value})
      }).then(function (response) { return response.json(); }).then(function (result) {
        if (result.success) {
          message.textContent = 'Thanks, your message was sent. We will reply soon.';
          form.reset();
        } else {
          message.textContent = 'Could not send. Please use WhatsApp or email us at ' + EMAIL;
        }
      }).catch(function () {
        message.textContent = 'Could not send. Please use WhatsApp or email us at ' + EMAIL;
      });
    });
    byId('wa').addEventListener('click', function () {
      if (!form.reportValidity()) return;
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(enquiryMessage(form)), '_blank', 'noopener');
    });
  }
}());
