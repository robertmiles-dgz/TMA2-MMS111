var tabButtons = document.querySelectorAll('.tab-btn');
var tabs = document.querySelectorAll('.tab');

function showTab(id) {
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove('active');
  }
  for (var j = 0; j < tabButtons.length; j++) {
    tabButtons[j].classList.remove('active');
    if (tabButtons[j].getAttribute('data-tab') === id) {
      tabButtons[j].classList.add('active');
    }
  }
  document.getElementById(id).classList.add('active');
  document.getElementById('mainNav').classList.remove('open'); // closes the phone menu
  window.scrollTo(0, 0);
}

for (var k = 0; k < tabButtons.length; k++) {
  tabButtons[k].addEventListener('click', function () {
    showTab(this.getAttribute('data-tab'));
  });
}

var matchOverlay = document.getElementById('matchOverlay');
var card = document.getElementById('swipeCard');
var nopeMsg = document.getElementById('nopeMsg');
var nopeCount = 0;

document.getElementById('likeBtn').addEventListener('click', function () {
  matchOverlay.classList.add('show');
});

document.getElementById('nopeBtn').addEventListener('click', function () {
  nopeCount++;
  card.classList.remove('shake');
  void card.offsetWidth;
  card.classList.add('shake');
  if (nopeCount === 1) {
    nopeMsg.textContent = "Nope? Give it a chance, it's about something important 😉";
  } else {
    nopeMsg.textContent = "Okay okay, you can still swipe right whenever you're ready.";
  }
});

document.getElementById('startBtn').addEventListener('click', function () {
  matchOverlay.classList.remove('show');
  showTab('what');
});

document.getElementById('keepSwiping').addEventListener('click', function () {
  matchOverlay.classList.remove('show');
});

var revealCards = document.querySelectorAll('.reveal-card');
for (var a = 0; a < revealCards.length; a++) {
  revealCards[a].addEventListener('click', function () {
    this.classList.toggle('open');
  });
}

var pills = document.querySelectorAll('.pill');
var views = document.querySelectorAll('.view');

for (var b = 0; b < pills.length; b++) {
  pills[b].addEventListener('click', function () {
    for (var c = 0; c < pills.length; c++) { pills[c].classList.remove('active'); }
    for (var d = 0; d < views.length; d++) { views[d].classList.remove('show'); }
    this.classList.add('active');
    document.getElementById(this.getAttribute('data-view')).classList.add('show');
  });
}
document.getElementById('v-men').classList.add('show');

var boxes = document.querySelectorAll('.checklist input');
var fill = document.getElementById('meterFill');
var meterText = document.getElementById('meterText');

function updateMeter() {
  var count = 0;
  for (var e = 0; e < boxes.length; e++) {
    if (boxes[e].checked) { count++; }
  }
  fill.style.width = (count / boxes.length * 100) + '%';
  if (count === 0) {
    meterText.textContent = '0 of 7 ticked. Start ticking!';
  } else if (count < boxes.length) {
    meterText.textContent = count + ' of 7 ticked. Keep going!';
  } else {
    meterText.textContent = 'All 7 ticked. That is a healthier, fairer hookup space! 🎉';
  }
}
for (var f = 0; f < boxes.length; f++) {
  boxes[f].addEventListener('change', updateMeter);
}

var form = document.getElementById('feedbackForm');
var formMsg = document.getElementById('formMsg');
var commentList = document.getElementById('commentList');

function timeNow() {
  return 'just now, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function buildPost(className, name, msg) {
  var box = document.createElement('div');
  box.className = className;

  var nameTag = document.createElement('b');
  nameTag.textContent = name;
  var timeTag = document.createElement('span');
  timeTag.className = 'time';
  timeTag.textContent = timeNow();
  var text = document.createElement('p');
  text.textContent = msg; 
  var btn = document.createElement('button');
  btn.className = 'reply-btn';
  btn.textContent = 'Reply';
  btn.setAttribute('data-to', name);

  box.appendChild(nameTag);
  box.appendChild(timeTag);
  box.appendChild(text);
  box.appendChild(btn);

  if (className === 'comment') {
    var replies = document.createElement('div');
    replies.className = 'replies';
    box.appendChild(replies);
  }
  return box;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  var name = document.getElementById('fName').value.trim();
  var msg = document.getElementById('fMsg').value.trim();

  if (msg === '') {
    formMsg.style.color = '#FD2B7B';
    formMsg.textContent = 'Please write a comment first.';
    return;
  }
  if (name === '') { name = 'Anonymous'; }

  commentList.insertBefore(buildPost('comment', name, msg), commentList.firstChild);

  formMsg.style.color = '#1f9d55';
  formMsg.textContent = 'Thank you! Your feedback was recorded.';
  form.reset();
});

function openReplyForm(thread, prefill) {
  var existing = thread.querySelector('.reply-form');
  if (existing) {
    existing.querySelector('.r-msg').value = prefill;
    existing.querySelector('.r-msg').focus();
    return;
  }
  var box = document.createElement('div');
  box.className = 'reply-form';
  box.innerHTML = '<input type="text" class="r-name" placeholder="Your name (or nickname)" maxlength="30">' +
    '<textarea class="r-msg" rows="2" maxlength="300" placeholder="Write a reply..."></textarea>' +
    '<div class="r-actions"><button class="btn btn-small r-send">Reply</button>' +
    '<button class="btn-cancel r-cancel">Cancel</button></div>';
  thread.insertBefore(box, thread.querySelector('.replies'));
  box.querySelector('.r-msg').value = prefill;
  box.querySelector('.r-msg').focus();
}

commentList.addEventListener('click', function (event) {
  var t = event.target;
  var thread = t.closest('.comment');
  if (!thread) { return; }

  if (t.classList.contains('reply-btn')) {
    var prefill = t.parentNode.classList.contains('reply') ? '@' + t.getAttribute('data-to') + ' ' : '';
    openReplyForm(thread, prefill);
  } else if (t.classList.contains('r-cancel')) {
    thread.querySelector('.reply-form').remove();
  } else if (t.classList.contains('r-send')) {
    var box = thread.querySelector('.reply-form');
    var msgBox = box.querySelector('.r-msg');
    var msg = msgBox.value.trim();
    var name = box.querySelector('.r-name').value.trim();
    if (msg === '') {
      msgBox.style.borderColor = '#FD2B7B';
      return;
    }
    if (name === '') { name = 'Anonymous'; }
    thread.querySelector('.replies').appendChild(buildPost('reply', name, msg));
    box.remove();
  }
});

var aboutOverlay = document.getElementById('aboutOverlay');

document.getElementById('nameLink').addEventListener('click', function (event) {
  event.preventDefault();
  aboutOverlay.classList.add('show');
});
document.getElementById('closeAbout').addEventListener('click', function () {
  aboutOverlay.classList.remove('show');
});

document.getElementById('menuBtn').addEventListener('click', function () {
  document.getElementById('mainNav').classList.toggle('open');
});

var goButtons = document.querySelectorAll('[data-go]');
for (var g = 0; g < goButtons.length; g++) {
  goButtons[g].addEventListener('click', function () {
    showTab(this.getAttribute('data-go'));
  });
}

var flipCards = document.querySelectorAll('.flip-card');
for (var h2 = 0; h2 < flipCards.length; h2++) {
  flipCards[h2].addEventListener('click', function () {
    this.classList.toggle('flipped');
  });
}

var zoomOverlay = document.getElementById('zoomOverlay');
var zoomImg = document.getElementById('zoomImg');
var zoomables = document.querySelectorAll('.chat-fig img, .infographic, img.photo');

for (var z = 0; z < zoomables.length; z++) {
  zoomables[z].addEventListener('click', function () {
    zoomImg.src = this.src;
    zoomImg.alt = this.alt;
    zoomOverlay.classList.add('show');
  });
}
function closeZoom() { zoomOverlay.classList.remove('show'); }
zoomOverlay.addEventListener('click', closeZoom);        
document.getElementById('zoomClose').addEventListener('click', closeZoom);
document.addEventListener('keydown', function (event) { 
  if (event.key === 'Escape') { closeZoom(); }
});
