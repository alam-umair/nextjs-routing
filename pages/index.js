import Link from "next/link";

import EventsItem from "../components/events/events-item";
import { getFeaturedEvents } from "../data";

const HomePage = () => {
  const featuredEvents = getFeaturedEvents();
  return (
    <div>
      <EventsItem items={featuredEvents} />
    </div>
  );
};

export default HomePage;
