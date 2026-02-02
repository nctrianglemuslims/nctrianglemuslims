import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, ExternalLink, ChevronDown } from 'lucide-react'
import { Button } from '../../components/ui/button'
import {ROUTES} from '../../constants/routes.ts';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '../../components/ui/sheet'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '../../components/ui/navigation-menu'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '../../components/ui/collapsible'
import { ScrollArea } from '../../components/ui/scroll-area'
import { cn } from '../../lib/utils'
import { FaWhatsapp } from 'react-icons/fa6'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const [openSections, setOpenSections] = useState({
    events: false,
    local: false,
    external: false,
  })

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const isActiveRoute = (path: string) => {
    return location.pathname === path
  }

  const isActiveSection = (section: string) => {
    return location.pathname.startsWith(section)
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        {/* Mobile Navigation */}
        <div className="flex h-15 items-center justify-between md:hidden">
          <div className="w-10" /> {/* Spacer for centering */}
          <Link to="/" className="group flex items-center">
            <img
              src="/logo.svg"
              alt="NC Triangle Muslims Logo"
              className="h-10 w-auto transition-all duration-300 group-hover:brightness-125 group-hover:drop-shadow-[0_0_10px_oklch(var(--primary))] group-hover:filter"
            />
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden h-20 items-center justify-between md:flex">
          <Link to="/" className="group flex items-center gap-3">
            <img
              src="/logo.svg"
              alt="NC Triangle Muslims Logo"
              className="h-10 w-auto transition-all duration-300 group-hover:brightness-125 group-hover:drop-shadow-[0_0_10px_oklch(var(--primary))] group-hover:filter"
            />
            <span className="text-xl font-semibold">NC Triangle Muslims</span>
          </Link>
          <div className="flex items-center gap-4">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={
                      isActiveSection('/events')
                        ? 'bg-accent text-accent-foreground'
                        : ''
                    }
                  >
                    Events
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-3 p-4 md:w-[290px] lg:w-[350px]">
                      <li>
                        <NavigationMenuLink asChild>
                          <Link
                            to="/events"
                            className={cn(
                              'block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
                              isActiveRoute('/events') &&
                                'bg-accent text-accent-foreground',
                            )}
                          >
                            <div className="text-sm leading-none font-medium">
                              Events Calendar
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              View upcoming community events in the Triangle
                              area
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link
                            to={ROUTES.ADD_EVENT}
                            target="_blank"
                            className={cn(
                              'block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
                              isActiveRoute(ROUTES.ADD_EVENT) &&
                                'bg-accent text-accent-foreground',
                            )}
                          >
                            <div className="text-sm leading-none font-medium">
                              Add Event
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Submit a new event to the community calendar
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={
                      isActiveSection('/local')
                        ? 'bg-accent text-accent-foreground'
                        : ''
                    }
                  >
                    Local
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-3 p-4 md:w-[290px] lg:w-[350px]">
                      <li>
                        <NavigationMenuLink asChild>
                          <Link
                            to="/masaajid"
                            className={cn(
                              'block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
                              isActiveRoute('/masaajid') &&
                                'bg-accent text-accent-foreground',
                            )}
                          >
                            <div className="text-sm leading-none font-medium">
                              Masaajid
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Find mosques in the Triangle area
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link
                            to="/halal-grocery"
                            className={cn(
                              'block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
                              isActiveRoute('/local/halal-food') &&
                                'bg-accent text-accent-foreground',
                            )}
                          >
                            <div className="text-sm leading-none font-medium">
                              Halal Grocery
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Discover halal grocery stores
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link
                            to="/healthcare-providers"
                            className={cn(
                              'block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
                              isActiveRoute('/local/healthcare') &&
                                'bg-accent text-accent-foreground',
                            )}
                          >
                            <div className="text-sm leading-none font-medium">
                              Healthcare Providers
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Find Muslim healthcare providers
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-3 p-4 md:w-[290px] lg:w-[350px]">
                      <li>
                        <NavigationMenuLink asChild>
                          <a
                            href="https://www.nc-mba.org/attorney-referrals"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="flex items-center gap-1 text-sm leading-none font-medium">
                              NC Muslim Bar Association
                              <ExternalLink className="h-3 w-3" />
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Find Muslim attorneys in North Carolina
                            </p>
                          </a>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink asChild>
                          <a
                            href="https://halaleatsnc.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="flex items-center gap-1 text-sm leading-none font-medium">
                              Halal Eats NC
                              <ExternalLink className="h-3 w-3" />
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Comprehensive guide to halal food in NC
                            </p>
                          </a>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <span className="h-6 w-px bg-gray-300 dark:bg-gray-700"></span>
            {/* Dark Mode Toggle */}
            <Button variant="ghost" size="icon" className="relative" asChild>
              {/* Link to whatsapp */}
              <Link
                to="https://chat.whatsapp.com/BpcWjQJQzMNGKwHTfJDEdw"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="h-6 w-6 text-gray-500 transition-colors duration-200 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Sheet */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent side="right" className="w-full max-w-sm p-0">
          <SheetHeader className="border-b border-border px-6 py-4">
            <SheetTitle className="text-left text-xl">
              NC Triangle Muslims
            </SheetTitle>
            <SheetDescription className="sr-only">
              Navigation menu for NC Triangle Muslims
            </SheetDescription>
          </SheetHeader>

          <ScrollArea className="h-[calc(100vh-5rem)]">
            <nav className="space-y-6 p-6">
              {/* Home */}
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className={cn(
                  'block rounded-md p-3 font-medium transition-colors',
                  isActiveRoute('/')
                    ? 'bg-accent text-accent-foreground'
                    : 'hover:bg-accent hover:text-accent-foreground',
                )}
              >
                Home
              </Link>

              {/* Events Section */}
              <Collapsible
                open={openSections.events}
                onOpenChange={() => toggleSection('events')}
              >
                <CollapsibleTrigger className="group flex w-full items-center justify-between rounded-md p-3 transition-colors hover:bg-accent hover:text-accent-foreground">
                  <span className="font-medium">Events</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 transition-transform duration-200',
                      openSections.events && 'rotate-180',
                    )}
                  />
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-2 space-y-2 pl-3">
                  <Link
                    to="/events"
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'block rounded-md p-3 transition-colors',
                      isActiveRoute('/events')
                        ? 'bg-accent text-accent-foreground'
                        : 'hover:bg-accent hover:text-accent-foreground',
                    )}
                  >
                    <div className="font-medium">Events Calendar</div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      View upcoming community events
                    </p>
                  </Link>
                  <Link
                    to={ROUTES.ADD_EVENT}
                    target="_blank"
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'block rounded-md p-3 transition-colors',
                      isActiveRoute(ROUTES.ADD_EVENT)
                        ? 'bg-accent text-accent-foreground'
                        : 'hover:bg-accent hover:text-accent-foreground',
                    )}
                  >
                    <div className="font-medium">Add Event</div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Submit a new event
                    </p>
                  </Link>
                </CollapsibleContent>
              </Collapsible>

              {/* Local Resources Section */}
              <Collapsible
                open={openSections.local}
                onOpenChange={() => toggleSection('local')}
              >
                <CollapsibleTrigger className="group flex w-full items-center justify-between rounded-md p-3 transition-colors hover:bg-accent hover:text-accent-foreground">
                  <span className="font-medium">Local</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 transition-transform duration-200',
                      openSections.local && 'rotate-180',
                    )}
                  />
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-2 space-y-2 pl-3">
                  <Link
                    to="/masaajid"
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'block rounded-md p-3 transition-colors',
                      isActiveRoute('/masaajid')
                        ? 'bg-accent text-accent-foreground'
                        : 'hover:bg-accent hover:text-accent-foreground',
                    )}
                  >
                    <div className="font-medium">Masaajid</div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Find mosques in the Triangle
                    </p>
                  </Link>
                  <Link
                    to="/halal-grocery"
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'block rounded-md p-3 transition-colors',
                      isActiveRoute('/local/halal-food')
                        ? 'bg-accent text-accent-foreground'
                        : 'hover:bg-accent hover:text-accent-foreground',
                    )}
                  >
                    <div className="font-medium">Halal Grocery</div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Discover halal grocery stores
                    </p>
                  </Link>
                  <Link
                    to="/healthcare-providers"
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'block rounded-md p-3 transition-colors',
                      isActiveRoute('/local/healthcare')
                        ? 'bg-accent text-accent-foreground'
                        : 'hover:bg-accent hover:text-accent-foreground',
                    )}
                  >
                    <div className="font-medium">Healthcare</div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Find Muslim healthcare providers
                    </p>
                  </Link>
                </CollapsibleContent>
              </Collapsible>

              {/* External Resources Section */}
              <Collapsible
                open={openSections.external}
                onOpenChange={() => toggleSection('external')}
              >
                <CollapsibleTrigger className="group flex w-full items-center justify-between rounded-md p-3 transition-colors hover:bg-accent hover:text-accent-foreground">
                  <span className="font-medium">Resources</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 transition-transform duration-200',
                      openSections.external && 'rotate-180',
                    )}
                  />
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-2 space-y-2 pl-3">
                  <a
                    href="https://www.nc-mba.org/attorney-referrals"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-md p-3 transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <div className="flex items-center gap-2 font-medium">
                      NC Muslim Bar Association
                      <ExternalLink className="h-3 w-3" />
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Find Muslim attorneys in NC
                    </p>
                  </a>
                  <a
                    href="https://halaleatsnc.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-md p-3 transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <div className="flex items-center gap-2 font-medium">
                      Halal Eats NC
                      <ExternalLink className="h-3 w-3" />
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Guide to halal food in NC
                    </p>
                  </a>
                </CollapsibleContent>
              </Collapsible>
            </nav>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </nav>
  )
}
