function show(id) {
  document.getElementById('menu').style.display = 'none';
  document.getElementById('plans').style.display = 'none';
  document.getElementById('book').style.display = 'none';
  document.getElementById('admin').style.display = 'none';
  document.getElementById(id).style.display = 'block';
}

show('menu');
function bookNow() {
  var name = document.getElementById('name').value;
  var phone = document.getElementById('phone').value;
  var date = document.getElementById('date').value;
  var plan = document.getElementById('plan').value;
  var pref = document.getElementById('pref').value;

  if (name == '' || phone == '' || date == '' || plan == '' || pref == '') {
    document.getElementById('message').innerText = 'Please fill all fields!';
    return;
  }

  if (phone.length != 10) {
    document.getElementById('message').innerText = 'Enter valid 10 digit phone number!';
    return;
  }

  var bookings = JSON.parse(localStorage.getItem('bookings') || '[]');

  var duplicate = bookings.find(function(b) {
    return b.phone == phone && b.plan == plan;
  });

  if (duplicate) {
    document.getElementById('message').innerText = 'This number already booked ' + plan + ' plan!';
    return;
  }

  bookings.push({
    name: name,
    phone: phone,
    plan: plan,
    pref: pref,
    date: date
  });

  localStorage.setItem('bookings', JSON.stringify(bookings));
  document.getElementById('message').innerText = 'Booking confirmed for ' + name + '!';
  showAdmin();
}

function showAdmin() {
  var bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
  var list = document.getElementById('bookingList');
  list.innerHTML = '';
  bookings.forEach(function(b) {
    list.innerHTML += '<tr><td>' + b.name + '</td><td>' + b.phone + '</td><td>' + b.plan + '</td><td>' + b.pref + '</td><td>' + b.date + '</td><td>Active</td></tr>';
  });
}