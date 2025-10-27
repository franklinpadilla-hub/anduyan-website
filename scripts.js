document.addEventListener('DOMContentLoaded', function(){
  var form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var name = form.name.value.trim();
      if(!name){ alert('Please enter your name.'); return; }
      alert('Message sent! Thank you, ' + name + '. (Demo — message not transmitted.)');
      form.reset();
    });
  }
});
