import { Fragment } from "react";
import { useRouter } from "next/router";

import { getEventById } from "../../data";

import EventSummary from "../../components/event-detail/event-summary";
import EventLogistics from "../../components/event-detail/event-logistics";
import EventContent from "../../components/event-detail/event-content";

const EventDetailsPage = () => {
  const router = useRouter();
  const id = router.query.id;

  const event = getEventById(id);

  if (!event) {
    return <p>No event found for this one.</p>;
  }

  return (
    <Fragment>
      <EventSummary title={event.title} />
      <EventLogistics
        date={event.date}
        address={event.location}
        image={event.image}
        imageAlt={event.title}
      />
      <EventContent>
        <p>{event.description}</p>
      </EventContent>
    </Fragment>
  );
};

export default EventDetailsPage;
