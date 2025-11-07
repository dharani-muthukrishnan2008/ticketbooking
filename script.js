const seats = document.querySelectorAll('.seat');
const count = document.getElementById('count');
const total = document.getElementById('total');
const movieSelect = document.getElementById('movie');
const confirmBtn = document.getElementById('confirmBtn');
const paymentSection = document.getElementById('payment-section');
const cashBtn = document.getElementById('cashBtn');
const gpayBtn = document.getElementById('gpayBtn');
const gpaySection = document.getElementById('gpay-section');
const payBtn = document.getElementById('payBtn');
const gpayPinInput = document.getElementById('gpay-pin');
const paymentMsg = document.getElementById('payment-msg');


let ticketPrice = +movieSelect.value;
let totalSeats = 0;
let totalPrice = 0;
const correctPin = "1234"; // GPay PIN

// Update selected seats and total price
function updateSelectedCount() {
  const selectedSeats = document.querySelectorAll('.seat.selected');
  totalSeats = selectedSeats.length;
  totalPrice = totalSeats * ticketPrice;
  count.textContent = totalSeats;
  total.textContent = totalPrice;
}

// Seat click event
seats.forEach(seat => {
  seat.addEventListener('click', () => {
    if (!seat.classList.contains('booked')) {
      seat.classList.toggle('selected');
      updateSelectedCount();
    }
  });
});

// Movie change event
movieSelect.addEventListener('change', q => {
  ticketPrice = +q.target.value;
  updateSelectedCount();
});

// Confirm Booking
confirmBtn.addEventListener('click', () => {
  if (totalSeats === 0) {
    alert("Please select at least one seat!");
    return;
  }
  paymentSection.classList.remove('hidden');
});

// Cash Payment
cashBtn.addEventListener('click', () => {
  bookSeats();
  showSummary();
});

// GPay Payment
gpayBtn.addEventListener('click', () => {
  paymentSection.classList.add('hidden');
  gpaySection.classList.remove('hidden');
});

// GPay Pay Now
payBtn.addEventListener('click', () => {
  const enteredPin = gpayPinInput.value.trim();
  if (enteredPin === "") {
    paymentMsg.textContent = "Please enter your PIN.";
    return;
  }

  if (enteredPin === correctPin) {
    paymentMsg.textContent = "";
    gpaySection.classList.add('hidden');
    bookSeats();
    showSummary(); // ✅ Show summary after correct payment
  } else {
    paymentMsg.textContent = "❌ Incorrect PIN. Try again.";
  }

  gpayPinInput.value = "";
});

// Function to mark seats as booked
function bookSeats() {
  document.querySelectorAll('.seat.selected').forEach(seat => {
    seat.classList.remove('selected');
    seat.classList.add('booked');
  });
  updateSelectedCount();
  paymentSection.classList.add('hidden');
}
