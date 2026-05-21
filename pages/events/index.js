import EventsItem from "../../components/events/events-item";
import { getAllEvents } from "../../data";
import { useRouter } from "next/router";
import EventSearch from "../../components/event-search/event-search";
import { Fragment } from "react";

const Events = () => {
  const router = useRouter();
  const allItems = getAllEvents();

  const clickHandler = (dateFilter) => {
    const { currentYear, currentMonth } = dateFilter;
    router.push(`/events/${currentYear}/${currentMonth}`);
  };

  return (
    <Fragment>
      <EventSearch onSearch={clickHandler} />
      <EventsItem items={allItems} />
    </Fragment>
  );
};

export default Events;
