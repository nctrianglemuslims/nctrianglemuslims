import { useMemo } from 'react'
import { FaCalendarAlt, FaStore, FaHospital, FaMosque } from 'react-icons/fa'
import { motion } from 'framer-motion'
import {ROUTES} from '../constants/routes.ts';
import { Button } from '../components/ui/button'
import { FeaturedEventsCarousel } from '../components/custom/FeaturedEventsCarousel'
import { EventList } from '../components/custom/events/EventList'
import { useEventsStore } from '../stores/eventsStore'
import { useMasaajidStore } from '../stores/masaajidStore'
import { useGroceryStoreStore } from '../stores/groceryStore'
import { useHealthcareProviderStore } from '../stores/healthcareProvidersStore'
import { useEventDetails } from '../hooks/use-event-details'
import { EventDetailsView } from '../components/custom/EventDetails'
import { Link } from 'react-router-dom'
import {
  CalendarPlus,
  Contact,
  ExternalLink,
  Building,
  Calendar,
} from 'lucide-react'

export function HomePageContent() {
  // Get events data from the store
  const eventsData = useEventsStore((state) => state.events)
  const getUpcomingFeaturedEvents = useEventsStore(
    (state) => state.getUpcomingFeaturedEvents,
  )
  const getUpcomingEventsMonth = useEventsStore(
    (state) => state.getUpcomingEventsMonth,
  )
  const getUpcomingEventsWeek = useEventsStore(
    (state) => state.getUpcomingEventsWeek,
  )
  const eventsLoading = useEventsStore((state) => state.loading)

  // Get data from other stores for stats
  const masaajid = useMasaajidStore((state) => state.masaajid)
  const masaajidLoading = useMasaajidStore((state) => state.loading)

  const groceryStores = useGroceryStoreStore((state) => state.stores)
  const groceryLoading = useGroceryStoreStore((state) => state.loading)

  const healthcareProviders = useHealthcareProviderStore(
    (state) => state.providers,
  )
  const healthcareLoading = useHealthcareProviderStore((state) => state.loading)

  // Event details hook for weekly events
  const { selectedEvent, open, setOpen, openEventDetails } = useEventDetails()

  // When the data is loaded, get the featured events
  const featuredEvents = useMemo(() => {
    if (!eventsData) return []
    const featuredEvents = getUpcomingFeaturedEvents()

    // If there are less than 3 featured events, add more from the upcoming events
    if (featuredEvents.length < 3) {
      const upcomingEvents = getUpcomingEventsMonth()

      // Filter out events that are already in featuredEvents
      const nonFeaturedEvents = upcomingEvents.filter(
        (upcoming) =>
          !featuredEvents.some((featured) => featured.rowId === upcoming.rowId),
      )

      featuredEvents.push(
        ...nonFeaturedEvents.slice(0, 3 - featuredEvents.length),
      )
    }

    return featuredEvents
  }, [eventsData, getUpcomingFeaturedEvents, getUpcomingEventsMonth])

  // Get the upcoming events for the month
  const upcomingMonthEvents = useMemo(() => {
    if (!eventsData) return []
    return getUpcomingEventsMonth()
  }, [eventsData, getUpcomingEventsMonth])

  // Get the upcoming events for the week
  const upcomingWeekEvents = useMemo(() => {
    if (!eventsData) return []
    return getUpcomingEventsWeek()
  }, [eventsData, getUpcomingEventsWeek])

  const statCards = [
    {
      title: 'Masaajid',
      count: masaajid.length,
      icon: <FaMosque className="h-5 w-5" />,
      link: '/masaajid',
      color: 'from-emerald-500 to-teal-600',
      bgClass:
        'bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900/20 dark:to-teal-900/30',
      textClass: 'text-emerald-700 dark:text-emerald-400',
      description: 'Discover local mosques and their jumah timings',
      loading: masaajidLoading,
    },
    {
      title: 'Halal Grocery',
      count: groceryStores.length,
      icon: <FaStore className="h-5 w-5" />,
      link: '/halal-grocery',
      color: 'from-blue-500 to-indigo-600',
      bgClass:
        'bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/30',
      textClass: 'text-blue-700 dark:text-blue-400',
      description: 'Find halal grocery stores in the area',
      loading: groceryLoading,
    },
    {
      title: 'Healthcare',
      count: healthcareProviders.length,
      icon: <FaHospital className="h-5 w-5" />,
      link: '/healthcare-providers',
      color: 'from-purple-500 to-violet-600',
      bgClass:
        'bg-gradient-to-br from-purple-100 to-violet-100 dark:from-purple-900/20 dark:to-violet-900/30',
      textClass: 'text-purple-700 dark:text-purple-400',
      description:
        'Get connected with local Muslim doctors and healthcare providers',
      loading: healthcareLoading,
    },
    {
      title: 'Events',
      count: upcomingMonthEvents.length,
      icon: <FaCalendarAlt className="h-5 w-5" />,
      link: '/events',
      color: 'from-amber-500 to-orange-600',
      bgClass:
        'bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/20 dark:to-orange-900/30',
      textClass: 'text-amber-700 dark:text-amber-400',
      description: 'Get involved with the Triangle Muslim community',
      loading: eventsLoading,
    },
  ]

  // External resources section
  const externalResources = [
    {
      title: 'NC Muslim Bar Association',
      icon: <Building className="h-5 w-5" />,
      description:
        'Connect with Muslim attorneys in North Carolina for legal assistance and guidance.',
      link: 'https://www.nc-mba.org/attorney-referrals',
    },
    {
      title: 'Halal Eats NC',
      icon: <Building className="h-5 w-5" />,
      description:
        'Comprehensive guide to halal food and restaurants throughout North Carolina.',
      link: 'https://halaleatsnc.com',
    },
  ]

  // Animation variants for framer-motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section with Gradient Background */}
      <section className="relative bg-gradient-to-b from-background via-background to-muted/30 py-12">
        <div
          className="absolute inset-0 bg-[size:20px_20px] opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(var(--foreground)/5% 1px, transparent 0)',
          }}
        ></div>

        {/* Subtle gradient orbs for background interest */}
        <div className="absolute top-20 right-1/4 h-32 w-32 rounded-full bg-primary/10 blur-3xl"></div>
        <div className="absolute bottom-10 left-1/3 h-24 w-24 rounded-full bg-blue-500/5 blur-2xl"></div>

        <div className="relative container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center"
          >
            <div className="mb-8 max-w-3xl">
              <h1 className="mb-4 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text pb-1 text-3xl font-bold tracking-tight text-transparent sm:text-4xl md:pb-3 md:text-5xl">
                NC Triangle <span className="text-emerald-500">Muslims</span>
              </h1>
              <p className="text-muted-foreground">
                Your comprehensive guide to Muslim community resources in North
                Carolina's Triangle region. Find masaajid, healthcare providers,
                halal food, and community events all in one place.
              </p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4"
            >
              {statCards.map((card) => (
                <motion.div
                  key={card.title}
                  variants={itemVariants}
                  className="transition duration-300"
                >
                  <Link to={card.link} className="block h-full">
                    <div className="flex h-full flex-col items-center rounded-lg border p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-sm">
                      <div
                        className={`mb-2 flex h-10 w-10 items-center justify-center rounded-full ${card.bgClass} ${card.textClass}`}
                      >
                        {card.icon}
                      </div>
                      <div className="font-semibold">
                        {card.loading ? '...' : card.count}
                      </div>
                      <div className="text-sm">{card.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {card.description}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="border-t py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8 text-center"
          >
            <h2 className="text-2xl font-bold sm:text-3xl">Featured Events</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {featuredEvents.length > 0 ? (
              <FeaturedEventsCarousel events={featuredEvents} />
            ) : (
              <div className="mx-auto py-8 text-center">
                <p className="text-muted-foreground">
                  {eventsLoading
                    ? 'Loading events...'
                    : 'No featured events at this time. Check back soon!'}
                </p>
              </div>
            )}
          </motion.div>

          <div className="mt-8 text-center">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="bg-gradient-to-r hover:from-primary/10 hover:to-primary/20"
            >
              <Link to={ROUTES.ADD_EVENT} target="_blank" className="flex items-center">
                Want to add an event? Submit it here!
                <CalendarPlus className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* This Week's Events Section */}
      <section className="border-t bg-muted/10 py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 text-center"
          >
            <h2 className="text-2xl font-bold sm:text-3xl">
              This Week's Events
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto max-w-4xl"
          >
            {upcomingWeekEvents.length > 0 ? (
              <div>
                <EventList
                  events={upcomingWeekEvents}
                  date={new Date()}
                  openEventDetails={openEventDetails}
                  filterByMonth={false}
                />
              </div>
            ) : (
              <div className="py-8 text-center">
                <p className="text-muted-foreground">
                  {eventsLoading
                    ? 'Loading events...'
                    : 'No events scheduled for this week.'}
                </p>
              </div>
            )}

            {upcomingWeekEvents.length > 0 && (
              <div className="mt-6 text-center">
                <Button asChild variant="outline" size="sm">
                  <Link to="/events" className="flex items-center">
                    View All Events
                    <Calendar className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* External Resources Section */}
      <section className="border-t bg-gradient-to-b from-background to-muted/20 py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 text-center"
          >
            <h2 className="text-2xl font-bold sm:text-3xl">Resources</h2>
            <p className="mx-auto max-w-lg text-sm text-muted-foreground">
              Additional resources serving the Muslims of North Carolina
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2"
          >
            {externalResources.map((resource) => (
              <motion.div
                key={resource.title}
                variants={itemVariants}
                className="rounded-lg border bg-card p-6 transition duration-300 hover:shadow-md"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-white">
                    {resource.icon}
                  </div>
                  <h3 className="font-semibold">{resource.title}</h3>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">
                  {resource.description}
                </p>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="w-full justify-center"
                >
                  <a
                    href={resource.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center"
                  >
                    Visit Website
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </a>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Community Connection Section */}
      <section className="border-t bg-gradient-to-r from-primary/5 to-emerald-500/5 py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-2xl font-bold text-transparent">
              Join Our Community
            </h2>
            <p className="mt-2 mb-6 text-muted-foreground">
              Connect with Muslims in the Triangle area through our WhatsApp
              group for community updates and announcements.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                asChild
                size="sm"
                className="bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90"
              >
                <a
                  href="https://chat.whatsapp.com/BpcWjQJQzMNGKwHTfJDEdw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center"
                >
                  Join WhatsApp Group
                  <ExternalLink className="ml-1 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-primary/20 hover:bg-primary/5"
              >
                <Link to="/contact" className="flex items-center">
                  Contact Us
                  <Contact className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Event Details Dialog for Weekly Events */}
      <EventDetailsView event={selectedEvent} open={open} setOpen={setOpen} />
    </div>
  )
}

// This wrapper is needed because we need to access the stores
export function HomePage() {
  return <HomePageContent />
}
