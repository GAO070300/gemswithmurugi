function go(id, btn){
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  var el = document.getElementById(id);
  if(el) el.classList.add('active');
  document.querySelectorAll('.nav button').forEach(b => b.classList.remove('active'));
  if(btn && btn.classList) btn.classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
}

function showToast(msg){
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.style.display = 'block';
  setTimeout(function(){ t.style.display = 'none'; }, 3200);
}

// MAIN GEMS. General Application to +82 10 2197 0239
function submitApp(e){
  e.preventDefault();
  var n = document.getElementById('fName').value;
  var em = document.getElementById('fEmail').value;
  var ph = document.getElementById('fPhone').value;
  var age = document.getElementById('fAge').value;
  var loc = document.getElementById('fLocation').value;
  var occ = document.getElementById('fOcc').value;
  var gain = document.getElementById('fGain').value;
  var why = document.getElementById('fWhy').value;
  var text = "Hi Murugi, I want to join GEMS WITH MURUGI.\n\nName: " + n + "\nEmail: " + em + "\nPhone: " + ph + "\nAge: " + age + "\nLocation: " + loc + "\nOccupation / Interest: " + occ + "\nHoping to gain: " + gain + "\nWhy join: " + why;
  showToast('Thank you ' + n + '! Opening WhatsApp to send your application...');
  setTimeout(function(){
    window.open('https://wa.me/821021970239?text=' + encodeURIComponent(text), '_blank');
  }, 800);
}

// EVENT ONLY. 23rd Jan 2027 to +254 715 279594
function submitEvent(e){
  e.preventDefault();
  var n=document.getElementById('eName').value;
  var ph=document.getElementById('ePhone').value;
  var age=document.getElementById('eAge').value;
  var school=document.getElementById('eSchool').value;
  var loc=document.getElementById('eLoc').value;
  var gain=document.getElementById('eGain').value;
  var text="Hi Grace, I want to REGISTER for GEMS WITH MURUGI EVENT.\n\nEvent: Personal Development Mentorship. Unveiling The Gem Within\nDate: Saturday, 23rd Jan 2027\nTime: 8:00am to 5:00pm\nVenue: Issacko Gardens, Embu-Meru Highway\n\nName: "+n+"\nPhone: "+ph+"\nAge: "+age+"\nSchool: "+school+"\nLocation: "+loc+"\nHoping to gain: "+gain;
  showToast('Thank you '+n+'! Opening WhatsApp to confirm your registration...');
  setTimeout(function(){
    window.open('https://wa.me/254715279594?text='+encodeURIComponent(text),'_blank');
  },800);
}

document.querySelectorAll('footer .f-links button').forEach(function(b){
  b.addEventListener('click', function(){
    var txt = b.textContent.toLowerCase();
    var map = {home:'home', 'about us':'about', 'our programs':'programs', 'meet the mentor':'mentor', testimonials:'testimonials', 'apply now':'apply', 'contact us':'apply'};
    go(map[txt] || 'home', null);
  });
});
function toggleMenu(){
  document.getElementById('mainNav').classList.toggle('open');
}
// Close menu when you click a link
document.querySelectorAll('.nav button').forEach(function(b){
  b.addEventListener('click', function(){
    document.getElementById('mainNav').classList.remove('open');
  });
});