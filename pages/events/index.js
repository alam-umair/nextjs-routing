import EventsItem from "../../components/events/events-item";

import { getAllEvents } from "../../data";

const Events = () => {
  const allItems = getAllEvents();
  return (
    <div>
      <EventsItem items={allItems} />
    </div>
  );
};

export default Events;
