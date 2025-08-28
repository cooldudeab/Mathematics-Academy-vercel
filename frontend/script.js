document.getElementById('bookingForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = Object.fromEntries(new FormData(e.target).entries());

  try {
    const res = await fetch('http://localhost:5000/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    document.getElementById('responseMsg').innerText = 'Booking Successful!';
    e.target.reset();
  } catch (err) {
    document.getElementById('responseMsg').innerText = 'Error submitting booking.';
  }
});
