import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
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

    const bodyOverflow = document.body.style.overflow;
    const htmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = htmlOverflow;
      window.removeEventListener('keydown', closeOnEscape);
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

  const dateFields = (
    <>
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
    </>
  );

  const mobileModal = typeof document !== 'undefined'
    ? createPortal(
        <div className={`booking-modal ${open ? 'booking-modal--open' : ''}`} aria-hidden={!open}>
          <form
            id="ayora-mobile-booking"
            className="booking-modal__panel"
            onSubmit={handleSubmit}
            role="dialog"
            aria-modal="true"
            aria-label="Private reservations"
          >
            <div className="booking-modal__panel-top">
              <div>
                <span>Private reservations</span>
                <strong>Shape your stay</strong>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close availability panel">
                <X size={25} strokeWidth={1.15} />
              </button>
            </div>

            <div className="booking-modal__intro">
              <p>Tell us when you would like to arrive. We will shape the rest around you.</p>
            </div>

            <div className="booking-modal__fields">
              {dateFields}
            </div>

            {message && <p className="booking-bar__message" role="alert">{message}</p>}

            <button className="booking-bar__submit booking-modal__submit" type="submit">
              Request availability <ArrowUpRight size={16} strokeWidth={1.4} />
            </button>

            <p className="booking-modal__note">Every request is reviewed personally by AYORA reservations.</p>
          </form>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <form className="booking-bar" onSubmit={handleSubmit} aria-label="Check AYORA availability">
        <button
          className="booking-bar__mobile-trigger"
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="ayora-mobile-booking"
        >
          <span>Check availability</span>
          <ArrowUpRight size={16} strokeWidth={1.4} />
        </button>

        <div className="booking-bar__panel">
          {dateFields}

          <button className="booking-bar__submit" type="submit">
            Request availability <ArrowUpRight size={16} strokeWidth={1.4} />
          </button>

          {message && <p className="booking-bar__message" role="alert">{message}</p>}
        </div>
      </form>

      {mobileModal}
    </>
  );
}
