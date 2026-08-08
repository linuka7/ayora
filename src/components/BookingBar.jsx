import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, Users, X } from './Icons';

function toDateInputValue(date) {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().split('T')[0];
}

function addDays(value, days) {
  const date = value ? new Date(`${value}T12:00:00`) : new Date();
  date.setDate(date.getDate() + days);
  return toDateInputValue(date);
}

export default function BookingBar() {
  const navigate = useNavigate();
  const today = useMemo(() => toDateInputValue(new Date()), []);
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [guests, setGuests] = useState('2');
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  const minimumDeparture = arrival ? addDays(arrival, 1) : addDays(today, 1);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function handleArrivalChange(event) {
    const nextArrival = event.target.value;
    setArrival(nextArrival);
    setMessage('');

    if (departure && departure <= nextArrival) {
      setDeparture(addDays(nextArrival, 1));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!arrival || !departure) {
      setMessage('Please choose your arrival and departure dates.');
      setOpen(true);
      return;
    }

    const params = new URLSearchParams({ arrival, departure, guests });
    setOpen(false);
    navigate(`/contact?${params.toString()}`);
  }

  return (
    <>
      <form className={`booking-bar ${open ? 'booking-bar--open' : ''}`} onSubmit={handleSubmit} aria-label="Check AYORA availability">
        <button
          className="booking-bar__mobile-trigger"
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
        >
          <span>Check availability</span>
          <ArrowUpRight size={16} strokeWidth={1.4} />
        </button>

        <div className="booking-bar__panel">
          <div className="booking-bar__panel-top">
            <div>
              <span>Private reservations</span>
              <strong>Shape your stay</strong>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close availability panel">
              <X size={22} strokeWidth={1.2} />
            </button>
          </div>

          <label className="booking-field">
            <CalendarDays size={16} strokeWidth={1.35} />
            <span>
              <small>Arrival</small>
              <input
                type="date"
                min={today}
                value={arrival}
                onChange={handleArrivalChange}
                required
                aria-label="Arrival date"
              />
            </span>
          </label>

          <label className="booking-field">
            <CalendarDays size={16} strokeWidth={1.35} />
            <span>
              <small>Departure</small>
              <input
                type="date"
                min={minimumDeparture}
                value={departure}
                onChange={(event) => {
                  setDeparture(event.target.value);
                  setMessage('');
                }}
                required
                aria-label="Departure date"
              />
            </span>
          </label>

          <label className="booking-field">
            <Users size={16} strokeWidth={1.35} />
            <span>
              <small>Guests</small>
              <select value={guests} onChange={(event) => setGuests(event.target.value)} aria-label="Number of guests">
                <option value="1">1 guest</option>
                <option value="2">2 guests</option>
                <option value="3">3 guests</option>
                <option value="4">4 guests</option>
                <option value="5+">5+ guests</option>
              </select>
            </span>
          </label>

          <button className="booking-bar__submit" type="submit">
            Request availability <ArrowUpRight size={16} strokeWidth={1.4} />
          </button>

          {message && <p className="booking-bar__message" role="alert">{message}</p>}
        </div>
      </form>

      <button
        className={`booking-bar__backdrop ${open ? 'booking-bar__backdrop--visible' : ''}`}
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close availability panel"
        tabIndex={open ? 0 : -1}
      />
    </>
  );
}
